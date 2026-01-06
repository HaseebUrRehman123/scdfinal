const express = require("express");
const proxy = require("express-http-proxy");
const app = express();

// Routes to backend services
// For Docker: use service names (auth-service, patient-service, etc.)
// For Local: use localhost with port numbers
const authService = process.env.AUTH_SERVICE || "http://localhost:4001";
const patientService = process.env.PATIENT_SERVICE || "http://localhost:4002";
const doctorService = process.env.DOCTOR_SERVICE || "http://localhost:4003";
const appointmentService = process.env.APPOINTMENT_SERVICE || "http://localhost:4004";

app.use("/auth", proxy(authService));
app.use("/users", proxy(patientService));
app.use("/doctors", proxy(doctorService));
app.use("/appointments", proxy(appointmentService));

app.get("/health", (_, res) => res.send("Gateway OK"));

app.listen(4000, () => console.log("API Gateway on 4000"));
