# Current Weather App

A simple interactive web page that displays current weather for a selected city using the WeatherAPI REST API.

## Features

- Dropdown to select between Toronto, Vancouver, and Calgary
- Fetches live weather data from WeatherAPI
- Displays city name, temperature, weather description, and a weather icon
- Updates automatically when a different city is selected

## Built With

- HTML5 (semantic tags)
- CSS3 (external stylesheet, mobile-first)
- JavaScript (Fetch API, DOM manipulation)
- lite-server (local development server)

## How to Generate a WeatherAPI Key

1. Go to [https://www.weatherapi.com/](https://www.weatherapi.com/)
2. Click "Sign Up" and create a free account
3. After signing in, your API key is shown on the dashboard
4. Copy the key

## How to Run

1. Clone the repository
2. Run `npm install` to install dependencies
3. Open `public/assets/js/app.js` and paste your WeatherAPI key into the `API_KEY` variable at the top
4. Run `npm start` to launch the app in your browser

## API

This project uses the [WeatherAPI](https://www.weatherapi.com/) Current Weather endpoint.