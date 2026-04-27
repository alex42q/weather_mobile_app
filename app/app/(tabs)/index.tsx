import BoxProperty from "@/components/ui/BoxProperty";
import HeaderComp from "@/components/ui/header-comp";
import ThreeDayForecast, {
  type ForecastItem,
} from "@/components/ui/three-day-forecast";
import { showCurrentWeather, showThreeDaysForecast } from "@/services/services";
import { useEffect, useState } from "react";
import { ImageBackground, ScrollView, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import * as Location from "expo-location";

type OpenWeatherPayload = {
  coord: { lon: number; lat: number };
  weather: [{ id: number; main: string; description: string; icon: string }];
  base: string;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
    sea_level: number;
    grnd_level: number;
  };
  visibility: number;
  wind: { speed: number; deg: number };
  name: string;
};

export default function HomeScreen() {
  const image = {
    uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiTNvshQdSHRPTyDhosjcsHeis88CnrLzzNOsjHZ4EC8EUUMflE0Zfsb-kO_A-ZOcFeC3JDgrbbjXFnDfHTNEai2JKbOl-B4tG_AulbcUKmS6_a8vBXyoE14q_zvEaW5WY87vXoePWPB6c7pDz6tOCVusU0t8ghnfMcyFs2QCab_krTUWp1RS9ylfwU3hZZepmqMIiJkv7M5ywphc-ev8ENNTk2oGnNKhWFHVQTUap8GjedwrWVUtAvuQuOBsT1yqgweN1a5gucoU3",
  };

  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [headerData, setHeaderData] = useState<OpenWeatherPayload | null>(null);
  const [forecastData, setForecastData] = useState<ForecastItem[]>([]);

  const fetchHeaderProps = async () => {
    try {
      if (!location) {
        throw new Error("No location access granted");
      }
      const data = await showCurrentWeather(
        location?.coords.latitude,
        location?.coords.longitude,
        "metric"
      );
      setHeaderData(data);
    } catch (e) {
      console.log(e);
    }
  };

  const fetchThreeDaysForecast = async () => {
    try {
      if (!location) {
        throw new Error("No location access granted");
      }
      const data = await showThreeDaysForecast(
        location?.coords.latitude,
        location?.coords.longitude,
        "metric"
      );
      setForecastData(data.list);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    async function getCurrentLocation() {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission to access location was denied");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    }

    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (!location) return;
    Promise.all([fetchHeaderProps(), fetchThreeDaysForecast()]);
  }, [location]);

  const metric = headerData
    ? {
        humidity: headerData.main.humidity,
        pressure: headerData.main.pressure,
        visibility: headerData.visibility / 1000,
        wind: headerData.wind.speed,
      }
    : null;

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1">
        <ImageBackground className="flex-1" source={image} resizeMode="cover">
          <View className="absolute inset-0 bg-black/40" />
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingTop: 8, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}
          >
            {errorMsg && (
              <Text className="text-white text-center mt-10 px-6">{errorMsg}</Text>
            )}
            {headerData && (
              <View className="mb-6">
                <HeaderComp
                  city={headerData.name}
                  image={headerData.weather[0].icon}
                  temp={headerData.main.temp.toString()}
                  description={headerData.weather[0].description}
                  feelsLike={headerData.main.feels_like}
                />
              </View>
            )}
            {headerData && metric && (
              <View className="px-3 mb-4 gap-3">
                <View className="flex-row gap-3">
                  <BoxProperty type="humidity" metric={metric} />
                  <BoxProperty type="pressure" metric={metric} />
                </View>
                <View className="flex-row gap-3">
                  <BoxProperty type="visibility" metric={metric} />
                  <BoxProperty type="wind" metric={metric} />
                </View>
              </View>
            )}
            {headerData && <ThreeDayForecast list={forecastData} />}
          </ScrollView>
        </ImageBackground>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
