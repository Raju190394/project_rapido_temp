# Real-Time Bike Taxi System

A full-stack, real-time bike taxi booking system featuring high-frequency location tracking, OTP verification, dynamic surge pricing, and an administrative dashboard.

## 🚀 Key Features

*   **Real-Time Tracking**: High-performance socket communication for live captain location updates (panning markers on map).
*   **OTP Verification**: Secure 4-digit OTP generated for every ride to ensure safety.
*   **Dynamic Surge pricing**: Automatic fare multiplier during peak hours (18:00 - 21:00).
*   **Interactive Map Selection**: Integrated Leaflet.js for choosing pickup and drop locations with distance-based fare calculation.
*   **SOS Safety Alert**: Instant emergency trigger for riders that highlights in the admin dashboard.
*   **Rating System**: Post-trip feedback loop for riders to rate their experience.
*   **Admin Dashboard**: Comprehensive overview of users, total rides, active trips, and real-time SOS alerts.

## 🛠️ Tech Stack

*   **Backend**: Node.js, Express.js
*   **Real-time**: Socket.io
*   **Database**: MySQL with Sequelize ORM
*   **Frontend**: HTML5, Vanilla CSS, Javascript (Axios, Leaflet.js)
*   **Mobile**: React Native (Screens provided in `rider-app` and `captain-app`)

## 📦 Installation & Setup

### 1. Prerequisites
*   Node.js (v14+)
*   MySQL Server

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Database Configuration
1. Create a database named `bike_taxi_db` in your MySQL.
2. Update the `.env` file with your credentials:
```env
PORT=5000
DATABASE_URL=mysql://root:password@localhost:3306/bike_taxi_db
JWT_SECRET=your_secret_key
```
3. Run migrations and seed data:
```bash
node sync-db.js  # Syncs schema
npm run seed     # Creates test rider/captain
```

### 4. Running the Project
```bash
# Start the backend server
npm run dev
```

## 🎮 How to Test (Simulator)

No mobile setup required for testing logic! 
1. Open `simulator.html` in any browser.
2. **Step 1**: Login as Rider and Captain (using seeded test accounts).
3. **Step 2**: As Rider, click on the **Map** to select Pickup & Drop points.
4. **Step 3**: Click "Confirm & Book".
5. **Step 4**: As Captain, "Accept Ride".
6. **Step 5**: Captain arrives, asks for OTP. Enter OTP in Captain's box and "Start Trip".
7. **Step 6**: Click "Simulate Movement" to see the bike move live on the Rider's map.
8. **Step 7**: Complete Trip and Rate!

## 🛡️ Admin Panel
Access the management console via `admin.html`. 
- Monitor active/completed rides.
- View real-time SOS alerts (rows turn Red).
- Analytics for total users and trip counts.

---
Built with ❤️ by Romanchal using AI
