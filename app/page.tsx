"use client";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import WeatherCard from "@/components/WeatherCard";
import Forecast from "@/components/Forcast";

export default function Home() {
  const [activeCity, setActiveCity] = useState("");

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-10">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-extrabold text-slate-900">WeatherApp</h1>
        </header>

        <SearchBar onSearch={(city) => setActiveCity(city)} />

        <div className="space-y-6">
          <WeatherCard city={activeCity} />
          <Forecast city={activeCity} />
        </div>
      </div>
    </main>
  );
}
