"use client";
import { useGetWeatherQuery } from "@/store/weatherApi";

export default function WeatherCard({ city }: { city: string }) {
  const { data, isLoading, isError, error } = useGetWeatherQuery(city, {
    skip: city === "",
  });

  if (isLoading)
    return <p className="text-blue-600 animate-pulse">Loading conditions...</p>;

  if (isError) {
    const status = (error as { status?: number })?.status;
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
        {status === 401
          ? "API Key pending activation (wait 30m)."
          : "City not found."}
      </div>
    );
  }

  if (!data)
    return <p className="text-slate-500 italic">Enter a city to begin.</p>;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-sm font-uppercase tracking-wider text-slate-500 uppercase">
            Current Weather
          </h2>
          <p className="text-3xl font-bold text-slate-900">{data.name}</p>
        </div>
        <div className="text-left md:text-right">
          <p className="text-5xl font-light text-blue-600">
            {Math.round(data.main.temp)}°C
          </p>
          <p className="text-slate-600 capitalize">
            {data.weather[0].description}
          </p>
        </div>
      </div>
    </div>
  );
}
