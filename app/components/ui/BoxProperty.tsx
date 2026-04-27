import { View, Image, ImageSourcePropType, Text } from "react-native";

type MetricMap = {
  humidity: number;
  pressure: number;
  visibility: number;
  wind: number;
};

type BoxPropertyProps = {
  type: string;
  metric: MetricMap;
};

const unitMap: Record<string, string> = {
  humidity: "%",
  pressure: "hPa",
  visibility: "km",
  wind: "m/s",
};

function getDescription(type: string, value: number): string {
  switch (type) {
    case "humidity":
      if (value < 30) return "Dry";
      if (value < 60) return "Comfortable";
      if (value < 80) return "Humid";
      return "Very humid";
    case "pressure":
      if (value < 1000) return "Low pressure";
      if (value <= 1020) return "Normal";
      return "High pressure";
    case "visibility":
      if (value < 1) return "Very poor";
      if (value < 4) return "Poor";
      if (value < 10) return "Moderate";
      return "Clear";
    case "wind":
      if (value < 1) return "Calm";
      if (value < 5) return "Light breeze";
      if (value < 10) return "Moderate";
      if (value < 20) return "Strong";
      return "Storm";
    default:
      return "";
  }
}

const iconMap: Record<string, ImageSourcePropType> = {
  humidity: require("../../assets/images/humidity.png"),
  pressure: require("../../assets/images/flexibility.png"),
  visibility: require("../../assets/images/visibility.png"),
  wind: require("../../assets/images/wind.png"),
};

export default function BoxProperty({ type, metric }: BoxPropertyProps) {
  const source =
    iconMap[type] ?? require("../../assets/images/flexibility.png");

  const sourceMetric = metric[type as keyof MetricMap];
  const unit = unitMap[type] ?? "";

  return (
    <View className="flex-1 bg-white/20 border border-white/30 rounded-2xl px-4 py-4">
      <View className="flex-row gap-2 items-center mb-4">
        <Image
          className="w-4 h-4"
          source={source}
          style={{ tintColor: "rgba(255,255,255,0.7)" }}
        />
        <Text className="text-xs uppercase tracking-widest text-white/60">
          {type}
        </Text>
      </View>
      <Text className="font-bold text-3xl text-white mb-1">
        {Math.round(sourceMetric)}
        <Text className="text-base font-normal text-white/60"> {unit}</Text>
      </Text>
      <Text className="text-xs text-white/70">
        {getDescription(type, sourceMetric)}
      </Text>
    </View>
  );
}
