const express = require("express");
const connectDB = require("./db");

const productRoutes = require("./routes/productRoute");
const vanneRoutes = require("./routes/vanneRoute");

const app = express();

app.use(express.json());

connectDB();

app.use("/api", productRoutes);
app.use("/api", vanneRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
