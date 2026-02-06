import { createApi, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import axios, { AxiosRequestConfig, AxiosError } from "axios";


interface WeatherResponse {
  name: string;
  main: { temp: number; humidity: number };
  weather: Array<{ description: string; icon: string }>;
}


interface ForecastItem {
  dt: number;
  main: { temp: number };
  weather: Array<{ description: string; icon: string }>;
  dt_txt: string;
}

interface ForecastResponse {
  list: ForecastItem[];
  city: { name: string };
}

const axiosBaseQuery =
  ({ baseUrl }: { baseUrl: string }): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig['method'];
      data?: AxiosRequestConfig['data'];
      params?: AxiosRequestConfig['params'];
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params }) => {
    try {
      const result = await axios({ 
        baseURL: baseUrl, 
        url, 
        method: method || 'GET', 
        data, 
        params 
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };

export const weatherApi = createApi({
  reducerPath: "weatherApi",
  baseQuery: axiosBaseQuery({
    baseUrl: "https://api.openweathermap.org/data/2.5/",
  }),
  endpoints: (builder) => ({
    getWeather: builder.query<WeatherResponse, string>({
      query: (city) => ({
        url: "weather",
        params: {
          q: city,
          units: "metric",
          appid: process.env.NEXT_PUBLIC_WEATHER_API_KEY ?? "",
        },
      }),
    }),
    getForecast: builder.query<ForecastResponse, string>({
      query: (city) => ({
        url: "forecast",
        params: {
          q: city,
          units: "metric",
          appid: process.env.NEXT_PUBLIC_WEATHER_API_KEY ?? "",
        },
      }),
    }),
  }),
});

export const { useGetWeatherQuery, useGetForecastQuery } = weatherApi;