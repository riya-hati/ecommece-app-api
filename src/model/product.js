import { model, Schema } from "mongoose";

const ProductSchema = new Schema(
	{
		name: { type: String, required: true },
		category: { type: String, required: true },
		price: { type: String, required: true },
	},
	{
		timestamps: true,
	},
);

export default model("Product", ProductSchema);
