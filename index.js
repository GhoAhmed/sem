const express = require("express");
const connectDB = require("./db");

const productRoutes = require("./routes/productRoute");

const app = express();

app.use(express.json());

connectDB();

app.use("/api", productRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
