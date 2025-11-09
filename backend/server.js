const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const cors = require("cors");
const dotenv = require("dotenv");
const productRoutes = require("./routes/productRoutes");
const sql = require("./config/db");

const app = express();
// read env files
dotenv.config();
const PORT = process.env.PORT || 3000;

//! SQL
async function initDB() {
  try {
    await sql`
    CREATE TABLE IF NOT EXISTS products(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;
    console.log("Database initialised successfully");
  } catch (error) {
    console.log(error);
  }
}

//! helmet middleware
//? helmet is a security middleware that helps to protect your app by setting various HTTP headers
app.use(helmet());

//* morgan middleware
//todo morgan is a logging middleware , It automatically logs incoming HTTP requests and their responses.
app.use(morgan("dev"));

// parse incoming data
app.use(express.json());

// CORS bypass
app.use(cors());

app.use("/api/products", productRoutes);

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is listening on port " + PORT);
  });
});
