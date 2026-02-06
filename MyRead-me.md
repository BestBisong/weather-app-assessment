My Weather App Project
This is a simple weather app I built using Next.js and Redux Toolkit. It lets you type in a city name and see the current temperature and what the weather looks like (sunny, cloudy).

How to get it running
I used npm for this project. Here is how you can set it up on your own computer:

Download the files: Clone this folder to your computer.

Install everything: Open your terminal in this folder and run:

npm install

This will download all the libraries I used, like Axios and Redux.

Get your API Key: You need a key from OpenWeatherMap.

Create a file in the main folder called .env

Put your key inside like this: NEXT_PUBLIC_WEATHER_API_KEY=your_key_here

Start the app: Run this command in your terminal:

npm run dev

Check it out: Go to http://localhost:3000 in your browser.

My Approach
I wanted to build this using modern tools that companies use, instead of just using basic React hooks.

Redux Toolkit (RTK) Query: I used this to handle the API calls. It’s cool because it automatically handles "Loading" and "Error" states for me, so the app doesn't crash if the internet is slow.

Axios: Instead of the standard fetch, I used Axios because it's better at handling errors and joining URLs together without making mistakes.

TypeScript: I used .tsx for everything to catch bugs early. I created "Interfaces" for the weather data so I always knew exactly what properties (like temp or humidity) I was getting back from the server.

Tailwind CSS: I used Tailwind for the styling because it makes it really fast to create a clean, professional look with classes like bg-slate-100 and shadow-md.

A few things I learned:
API keys aren't active immediately, I had to wait about 30 minutes for my OpenWeatherMap key to start working.

Handling "401 Unauthorized" errors is important so the user knows if the key is the problem or if they just typed the city name wrong.
