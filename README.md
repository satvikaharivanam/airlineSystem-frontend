# Airline Reservation System - React Frontend

## Run it
```
npm install
npm start
```

## Backend URL
Change the URL in `src/config.js` if your Spring Boot app runs on a different port.

## What to change
Every API call is plain axios, right inside the page that uses it (no separate api folder,
easier to find). Every call has a `// TODO` comment above it - that's where you put your
actual endpoint path, request fields, and response fields to match your controllers/DTOs.

Pages:
- Login.js / Register.js - admin & customer auth
- AdminDashboard.js - links to admin pages
- AddAirport.js / AddAirplane.js / AddFlight.js - admin CRUD pages
- ViewBookings.js - admin view of all bookings
- CustomerHome.js - list/search flights
- BookFlight.js - flight details + book seat
- MyBookings.js - customer's bookings + cancel
- Wallet.js - view balance + add money

Login saves `token`, `role`, `userId` to localStorage - customer pages read `userId` from
there to know who's booking/paying.
