import { Image, View, Text } from "react-native";

export type ForecastItem = {
  dt_txt: string;
  main: {
    temp_min: number;
    temp_max: number;
  };
  weather: [{ icon: string }];
};

type DayForecast = {
  date: string;
  temp_min: number;
  temp_max: number;
  icon: string;
};

type ThreeDayForecastProps = {
  list: ForecastItem[];
};

export function findWeatherRange(list: ForecastItem[]): DayForecast[] {
  const today = new Date().toISOString().split("T")[0];

  const byDate = list.reduce<Record<string, ForecastItem[]>>((acc, item) => {
    const date = item.dt_txt.split(" ")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(item);
    return acc;
  }, {});

  const days = Object.keys(byDate)
    .sort()
    .filter((d) => d >= today)
    .slice(0, 3);

  return days.map((date) => {
    const items = byDate[date];
    const temp_min = Math.min(...items.map((i) => i.main.temp_min));
    const temp_max = Math.max(...items.map((i) => i.main.temp_max));
    const midday = items.find((i) => i.dt_txt.includes("12:00:00"));
    const icon = (midday ?? items[0]).weather[0].icon;
    return { date, temp_min, temp_max, icon };
  });
}

function getDayLabel(dateStr: string, index: number): string {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  return new Date(dateStr + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
  });
}

export default function ThreeDayForecast({ list }: ThreeDayForecastProps) {
  const forecast = findWeatherRange(list);
  const iconBase = process.env.EXPO_PUBLIC_OPEN_WEATHER_ICON_URL;

  return (
    <View className="mx-3 bg-white/20 border border-white/30 rounded-2xl px-4">
      <Text className="text-xs uppercase tracking-widest text-white/60 pt-3 pb-1">
        3-Day Forecast
      </Text>
      {forecast.map((day, index) => (
        <View
          key={day.date}
          className={`flex-row items-center justify-between py-3 ${
            index < forecast.length - 1 ? "border-b border-white/20" : ""
          }`}
        >
          <Text className="text-sm font-semibold text-white w-24">
            {getDayLabel(day.date, index)}
          </Text>
          <Image
            className="w-8 h-8"
            source={{ uri: `${iconBase}/img/wn/${day.icon}@2x.png` }}
          />
          <Text className="text-sm font-medium text-white">
            {Math.round(day.temp_min)}° / {Math.round(day.temp_max)}°
          </Text>
        </View>
      ))}
    </View>
  );
}
