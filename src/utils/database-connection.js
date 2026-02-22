import mongoose from "mongoose";
import logger from "./logger.js";

mongoose.connection.on("connected", () => {
	logger.info(`Database Connected`);
});

mongoose.connection.on("disconnected", () => {
	logger.error(`Database Connection Error`);
});

const databaseConnection = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
	} catch (error) {
		logger.error(error);
	}
};

export default databaseConnection;
