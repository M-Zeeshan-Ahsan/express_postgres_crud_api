import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import Pool from "./config/dg.js";
import userRoutes from "./routes/userRoutes.js";
import errorhandler from "./middleware/errorHandler.js";
import createUserTable from "./data/createUserTable.js";

dotenv.config();
console.log(process.env.PG_PASSWORD);
const app = express();
//Middleware
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use(cors());
app.use("/api", userRoutes);
app.use(errorhandler);

//create table before starting the server
createUserTable();

app.get("/", async (req, res) => {
  const result = await Pool.query("SELECT current_database() as db_name");
  res.send(`Connected to database: ${result.rows[0].db_name}`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
