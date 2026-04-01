const express = require("express");
const app = express();
app.get("/health", (req, res) => {
res.json({ status: "ok", timestamp: new Date() });`napp.get("/api/user", (req, res) => res.json({ id: 1 }));
});
app.get("/api/activities", (req, res) => {
res.json([]);
});
app.listen(3000, () => console.log("VitalSync API on :5000"));
