import express from "express";
import dotenv from "dotenv";
import logger from "./utils/logger.js";
import databaseConnection from "./utils/database-connection.js";
import { productRoutes } from "./routes/index.js";
dotenv.config();

const app = express();
const port = 8000;

app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
	res.send("Hello");
});

app.use("/api/product", productRoutes);

app.listen(port, async () => {
	logger.info(`listening on port no ${port}`);
	await databaseConnection();
});
