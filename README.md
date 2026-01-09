# Notes App (React Native + Node.js)

A clean and minimal Notes App built with React Native (Expo) and Node.js (Express) with MongoDB.

## Features
- View all notes
- Create new notes
- Edit existing notes
- Delete notes
- Persistent storage via REST API and MongoDB

## Project Structure
- `backend/`: Node.js Express server
- `frontend/`: Expo React Native application

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Update `MONGODB_URI` in `.env` with your MongoDB Atlas connection string.
5. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. **Important**: Update the `API_BASE_URL` in `src/services/api.js` if you are using a physical device or a different network setup.
   - For Android Emulator: `http://10.0.2.2:5000/notes` (default)
   - For iOS Simulator: `http://localhost:5000/notes`
   - For Physical Device: Use your machine's local IP (e.g., `http://192.168.1.10:5000/notes`)
4. Start the Expo project:
   ```bash
   npx expo start
   ```
5. Press `a` to run on Android emulator.

## Environment Variables
The backend requires a `MONGODB_URI` to connect to the database. You can get one for free at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
