const express = require("express");
const connectDB = require("./config/db");
const adminRoutes = require("./routes/admin/admin.routes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/admin", adminRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  connectDB();
  console.log(`Server running on http://localhost:${PORT}`);
});
