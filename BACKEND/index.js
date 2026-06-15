import connectDB from "./src/db/connectDB.js";
import app from "./app.js";
import dotenv from "dotenv";
dotenv.config("./.env");

connectDB()
  .then((data) => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
  });
