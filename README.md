# Farmer Weather

A full-stack weather planner for farmers. Farmers save their farm location, view the current weather and a 7-day forecast, and save favorable dates to a calendar with personal notes.

## Features
- User registration and login (JWT authentication)
- Farmer profile with a saved, updatable farm location
- Current weather and 7-day forecast (temperature, humidity, rain chance, wind)
- Suggested favorable days based on rain, wind, and temperature
- Save favorable dates to a calendar and add personal notes
- View, edit, and delete saved dates
- Dashboard showing current weather and saved dates together

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JSON Web Tokens, bcrypt
- **Weather data:** Open-Meteo API (free, no API key needed)

## Getting Started

### Prerequisites
- Node.js 18 or higher
- A MongoDB database (for example, MongoDB Atlas)

### 1. Clone the project
```bash
git clone https://github.com/Dh-ara/farmer-weather.git
cd farmer-weather
```

### 2. Set up the server
```bash
cd server
npm install
```
Create `server/.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
```
Start the server:
```bash
npm run dev
```

### 3. Set up the client
```bash
cd client
npm install
```
Create `client/.env`:
```
VITE_API_URL=http://localhost:5000/api
```
Start the client:
```bash
npm run dev
```
Open http://localhost:5173

## API Overview
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Log in |
| GET | /api/auth/me | Get the current user |
| PUT | /api/profile/location | Save or update the farm location |
| GET | /api/weather | Current weather and 7-day forecast |
| POST | /api/saved-dates | Save a favorable date |
| GET | /api/saved-dates | List saved dates |
| PUT | /api/saved-dates/:id | Edit a saved date's note |
| DELETE | /api/saved-dates/:id | Delete a saved date |

## Author
Aina Oluwadarasimi (Dara)