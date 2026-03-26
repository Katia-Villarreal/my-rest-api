import "dotenv/config";
import express from 'express';
import morgan from "morgan";
import cors from "cors";
import indexRoutes from "./routes/index.routes.js"
import loginRoutes from "./routes/login.routes.js"
import usersRoutes from "./routes/users.routes.js"

const app = express();
app.use(cors());
app.use(express.json());
app.use(indexRoutes);
app.use(loginRoutes);
app.use(usersRoutes);
app.use(morgan("dev"));

app.listen(5000, console.log("http://localhost:5000"));