"use client";
import { useGetForecastQuery } from "@/store/weatherApi";

export default function Forecast({ city }: { city: string }) {
  const { data, isLoading } = useGetForecastQuery(city, { skip: city === "" });

  if (isLoading || !data) return null;


  const dailyData = data.list.filter((item) => item.dt_txt.includes("12:00:00"));

  return (
    <div className="mt-8">
      <h3 className="text-xl font-bold mb-4 text-slate-800">5 Day Forecast</h3>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
        {dailyData.map((day) => (
          <div key={day.dt} className="bg-white p-4 rounded-lg shadow-sm border text-center">
            <p className="font-medium text-slate-600">
              {new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}
            </p>
            <p className="text-2xl font-bold my-2">{Math.round(day.main.temp)}°C</p>
            <p className="text-xs capitalize text-slate-500">{day.weather[0].description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}