# Project Explanation & Interview Guide

This document provides a detailed breakdown of the system for both beginners and developers preparing for interviews.

## 1. For Beginners: How it works step-by-step

### The Ride Flow
1. **User requests a ride:** The Rider app sends pickup/drop coordinates to the backend via a REST API (`POST /api/rides/request`).
2. **Finding a Captain:** The backend saves the ride in the database and broadcasts a message to all online captains using Socket.io (`io.to('all_captains').emit('new_ride_request')`).
3. **Captain accepts:** A captain clicks "Accept". The app calls `POST /api/rides/accept/rideId`. The backend updates the ride status and notifies the specific rider via their private socket room.
4. **Live Tracking:** Once accepted, the captain's app starts sending GPS coordinates every 5 seconds to the server. The server forwards these coordinates only to the rider who requested that specific ride using "Socket Rooms".
5. **Status Updates:** As the captain moves through stages (ARRIVED -> ON_TRIP -> COMPLETED), the backend keeps the rider informed in real-time.

## 2. Interview-Ready Explanations (Senior Level)

### Q: Why use Socket.io instead of polling?
**Answer:** Polling (repeatedly asking the server for updates) is resource-heavy and introduces latency. Socket.io provides a persistent, full-duplex connection. For a bike taxi system where location changes every few seconds, WebSockets are essential for a smooth, lag-free experience and to reduce server overhead from thousands of HTTP requests.

### Q: How do you handle security and data privacy in real-time updates?
**Answer:** We use **Socket Rooms**. When a ride starts, we create a room unique to that `rideId`. Only the authorized rider and the assigned captain are allowed to "join" this room. When the captain emits a location, it’s broadcast ONLY to that room. This ensures someone else cannot listen to a captain's live location.

### Q: How would you scale this to handle 10,000+ simultaneous rides?
**Answer:**
1. **Load Balancing:** Use multiple backend instances behind a Load Balancer (like Nginx).
2. **Redis Adapter:** Since Socket.io is stateful, different users might be connected to different servers. We use a **Redis Adapter** to sync events across all server instances.
3. **Database Optimization:** Use spatial indexing in MySQL/PostgreSQL for fast proximity searches (finding captains near a rider).
4. **Rate Limiting:** Throttle location updates if necessary to prevent network congestion.

### Q: Why Sequelize and MySQL?
**Answer:** MySQL is a reliable relational database perfect for transaction-heavy systems like rides (where ACID properties are important). Sequelize is a powerful ORM that simplifies database interactions, provides validation, and makes it easy to switch databases if needed in the future.

### Q: How do you handle authentication for Sockets?
**Answer:** We use a JWT-based authentication middleware for the socket connection. When the client initializes the socket, they pass the token in the `auth` object. The server verifies this token before allowing the connection, ensuring only registered users can access real-time features.

## 3. Key Technical Decisions
- **REST vs Sockets:** REST is used for transactional actions (login, requesting ride, accepting ride) because it's easier to handle errors and retries. Sockets are used for high-frequency data (live location, status notifications).
- **Enums for Status:** Using Enums for ride status (REQUESTED, ACCEPTED, etc.) ensures data integrity and prevents invalid state transitions.
- **Role-based Auth:** We use a single `Users` table but differentiate with a `role` field. this keeps the architecture simple while allowing specific logic for Riders and Captains.
