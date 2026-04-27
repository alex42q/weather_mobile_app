import { Image, View, Text } from "react-native";

type HeaderCompProps = {
  city: string;
  image: string;
  temp: string;
  description: string;
  feelsLike: number;
};

export default function HeaderComp({
  city,
  image,
  temp,
  description,
  feelsLike,
}: HeaderCompProps) {
  const icon = `${process.env.EXPO_PUBLIC_OPEN_WEATHER_ICON_URL}/img/wn/${image}@2x.png`;
  const roundTemp = Math.round(parseFloat(temp));

  return (
    <View className="items-center gap-1 py-6">
      <Text className="text-sm font-medium text-white/70 uppercase tracking-widest">
        {city}
      </Text>
      <Image className="w-28 h-28" source={{ uri: icon }} />
      <Text className="text-[5.5rem] font-bold text-white leading-none">
        {roundTemp}°
      </Text>
      <Text className="text-xl font-semibold capitalize text-white mt-1">
        {description}
      </Text>
      <View className="bg-white/20 border border-white/30 rounded-full px-5 py-2 mt-2">
        <Text className="text-sm text-white/90">
          Feels like {Math.round(feelsLike)}°
        </Text>
      </View>
    </View>
  );
}
