# WeatherBee

A responsive, vanilla JavaScript web application that allows users to look up current weather conditions for cities around the world.

## Features

- **City Search**: Look up weather by city name (e.g., "London", "Newark, NJ, US").
- **Unit Conversion**: Toggle seamlessly between Celsius (Metric) and Fahrenheit (Imperial).
- **Real-time Data**: Fetches live weather data using the OpenWeatherMap API.
- **Robust Error Handling**:
  - Detects invalid city names.
  - Handles network/connectivity issues.
  - Prevents race conditions during rapid inputs.
- **Responsive Design**: Adapts to different screen sizes using CSS Flexbox.

## Technologies Used

- **HTML5**: Semantic structure and form validation.
- **CSS3**: Custom styling with Flexbox.
- **JavaScript (ES6+)**:
  - `fetch` API for asynchronous data retrieval.
  - DOM manipulation for dynamic updates.
  - Event listeners for form submission and state changes.
- **OpenWeatherMap API**: Third-party service for weather data.

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. Enter a city name and click "Look Up Weather" (or press Enter).

## Setup

No build step or package manager is required. This is a static site.

*Note: This project currently uses a client-side API key for demonstration purposes.*