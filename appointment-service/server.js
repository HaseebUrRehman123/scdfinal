const express = require("express");
const axios = require("axios");
const app = express();

app.use(express.json());

let appointments = [];

app.post("/appointments", async (req, res) => {
  const { userId, doctorId, date } = req.body;

  appointments.push({ userId, doctorId, date });

  // notify
  try {
    await axios.post("http://notification-service:4005/notify", {
      message: "Appointment Booked"
    });
  } catch (err) {
    console.log("Notification service error (in docker will resolve via service name)");
  }

  res.json({ message: "Appointment confirmed" });
});

app.get("/appointments", (req, res) => {
  res.json(appointments);
});

app.delete("/appointments/:id", (req, res) => {
  appointments.splice(req.params.id, 1);
  res.json({ message: "Appointment cancelled" });
});

app.get("/health", (_, res) => res.send("Appointment OK"));

app.listen(4004, () => console.log("Appointment Service on 4004"));
