import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../config";

const COLORS = ["#a99cf5", "#8fd3c0", "#ffc4a3", "#9cc9f0", "#f5b3cb", "#f3dc8a"];

function AdminAnalytics() {
  const [bookings, setBookings] = useState([]);
  const [flights, setFlights] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [airports, setAirports] = useState([]);
  const [airplanes, setAirplanes] = useState([]);

  useEffect(() => {
    axios.get(BASE_URL + "/admin/bookings").then((r) => setBookings(r.data)).catch((e) => console.log(e));
    axios.get(BASE_URL + "/flights").then((r) => setFlights(r.data)).catch((e) => console.log(e));
    axios.get(BASE_URL + "/customers").then((r) => setCustomers(r.data)).catch((e) => console.log(e));
    axios.get(BASE_URL + "/airports").then((r) => setAirports(r.data)).catch((e) => console.log(e));
    axios.get(BASE_URL + "/airplanes").then((r) => setAirplanes(r.data)).catch((e) => console.log(e));
  }, []);

  const priceOf = (b) => {
    const c = b.seat.seatClass;
    if (c === "ECONOMY") return b.flight.economyPrice;
    if (c === "BUSINESS") return b.flight.businessPrice;
    return b.flight.firstClassPrice;
  };

  // ---------- numbers ----------
  const totalRevenue = bookings.reduce((sum, b) => sum + priceOf(b), 0);

  // bookings by seat class
  const classCount = { ECONOMY: 0, BUSINESS: 0, FIRST: 0 };
  bookings.forEach((b) => { classCount[b.seat.seatClass] = (classCount[b.seat.seatClass] || 0) + 1; });
  const classEntries = Object.entries(classCount);

  // donut (conic-gradient)
  let acc = 0;
  const donutStops = classEntries.map(([name, count], i) => {
    const pct = bookings.length ? (count / bookings.length) * 100 : 0;
    const stop = `${COLORS[i]} ${acc}% ${acc + pct}%`;
    acc += pct;
    return stop;
  });
  const donut = bookings.length ? `conic-gradient(${donutStops.join(", ")})` : "#e5e7eb";

  // revenue per flight
  const revByFlight = {};
  bookings.forEach((b) => {
    revByFlight[b.flight.flightNum] = (revByFlight[b.flight.flightNum] || 0) + priceOf(b);
  });
  const revEntries = Object.entries(revByFlight).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxRev = revEntries.length ? revEntries[0][1] : 1;

  // bookings per route
  const routeCount = {};
  bookings.forEach((b) => {
    const r = b.flight.sourceAirport.airportCode + " → " + b.flight.destinationAirport.airportCode;
    routeCount[r] = (routeCount[r] || 0) + 1;
  });
  const routeEntries = Object.entries(routeCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const maxRoute = routeEntries.length ? routeEntries[0][1] : 1;

  // flights by status
  const statusCount = {};
  flights.forEach((f) => { statusCount[f.status] = (statusCount[f.status] || 0) + 1; });
  const statusEntries = Object.entries(statusCount);

  // top customers by spend
  const spend = {};
  bookings.forEach((b) => {
    spend[b.customer.customerName] = (spend[b.customer.customerName] || 0) + priceOf(b);
  });
  const topCustomers = Object.entries(spend).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const statCards = [
  { label: "Total Revenue", value: "₹" + totalRevenue.toLocaleString(), icon: "💰", bg: "#e4dffb" },
  { label: "Bookings", value: bookings.length, icon: "🎫", bg: "#d3e8fb" },
  { label: "Customers", value: customers.length, icon: "👥", bg: "#fcdbe6" },
  { label: "Flights", value: flights.length, icon: "✈️", bg: "#ffe0d1" },
  { label: "Airports", value: airports.length, icon: "🏢", bg: "#cdf0e3" },
  { label: "Airplanes", value: airplanes.length, icon: "🛩️", bg: "#fdf3c8" },
];

  return (
    <div className="container mt-4 mb-5">
      <h2 className="mb-4 fw-bold">📊 Analytics Dashboard</h2>

      {/* stat cards */}
      <div className="row g-3 mb-4">
        {statCards.map((c) => (
          <div className="col-6 col-lg-4 col-xl-2" key={c.label}>
            <div className="stat-card" style={{ background: c.bg }}>
              <div style={{ fontSize: "1.6rem" }}>{c.icon}</div>
              <div className="fs-4 fw-bold">{c.value}</div>
              <div className="small">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        {/* donut */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 h-100 chart-card">
            <div className="card-body">
              <h5 className="mb-3">Bookings by Class</h5>
              <div className="d-flex justify-content-center mb-3">
                <div className="donut" style={{ background: donut }}>
                  <div className="donut-hole">{bookings.length}<small>total</small></div>
                </div>
              </div>
              {classEntries.map(([name, count], i) => (
                <div className="d-flex justify-content-between small mb-1" key={name}>
                  <span><span className="dot" style={{ background: COLORS[i] }}></span>{name}</span>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* revenue per flight */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 h-100 chart-card">
            <div className="card-body">
              <h5 className="mb-3">Revenue by Flight</h5>
              {revEntries.length === 0 && <p className="text-muted">No bookings yet.</p>}
              {revEntries.map(([flightNum, rev], i) => (
                <div className="mb-3" key={flightNum}>
                  <div className="d-flex justify-content-between small">
                    <span>{flightNum}</span>
                    <strong>₹{rev.toLocaleString()}</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: (rev / maxRev) * 100 + "%", background: COLORS[i % COLORS.length] }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* popular routes */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 h-100 chart-card">
            <div className="card-body">
              <h5 className="mb-3">Popular Routes</h5>
              {routeEntries.length === 0 && <p className="text-muted">No bookings yet.</p>}
              {routeEntries.map(([route, count], i) => (
                <div className="mb-3" key={route}>
                  <div className="d-flex justify-content-between small">
                    <span>{route}</span>
                    <strong>{count} booking{count > 1 ? "s" : ""}</strong>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: (count / maxRoute) * 100 + "%", background: COLORS[(i + 2) % COLORS.length] }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* flight status + top customers */}
        <div className="col-lg-6">
          <div className="card shadow-sm border-0 mb-3 chart-card">
            <div className="card-body">
              <h5 className="mb-3">Flights by Status</h5>
              <div className="d-flex flex-wrap gap-2">
                {statusEntries.length === 0 && <p className="text-muted mb-0">No flights yet.</p>}
                {statusEntries.map(([status, count], i) => (
                  <span className="badge rounded-pill px-3 py-2" style={{ background: COLORS[i % COLORS.length] }} key={status}>
                    {status} · {count}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card shadow-sm border-0 chart-card">
            <div className="card-body">
              <h5 className="mb-3">🏆 Top Customers by Spend</h5>
              {topCustomers.length === 0 && <p className="text-muted mb-0">No bookings yet.</p>}
              {topCustomers.map(([name, amt], i) => (
                <div className="d-flex justify-content-between align-items-center py-2 border-bottom" key={name}>
                  <span><span className="rank" style={{ background: COLORS[i % COLORS.length] }}>{i + 1}</span>{name}</span>
                  <strong>₹{amt.toLocaleString()}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAnalytics;