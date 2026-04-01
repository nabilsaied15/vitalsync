const express = require("express");
const app = express();
app.get("/health", (req, res) => {
res.json({ status: "ok", timestamp: new Date() });`napp.get("/api/user", (req, res) => res.json({ id: 1 }));
});
app.get("/api/activities", (req, res) => {
res.json([]);
});
<<<<<<< HEAD
app.listen(3000, () => console.log("VitalSync API on :4000"));
=======
app.listen(3000, () => console.log("VitalSync API on :5000"));
>>>>>>> feature/conflict-2
