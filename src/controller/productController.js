import ProductSchema from "../model/product.js";

const productController = {
	async addProduct(req, res) {
		try {
			const { name, category, price } = req.body;
			if (!name || !category || !price) {
				return res.status(400).json({ message: "All fields are required" });
			}
			const createdProduct = await ProductSchema.create({
				name,
				category,
				price,
			});
			return res.status(201).json({
				message: "Product created successfully",
				data: createdProduct,
			});
		} catch (error) {
			res.status(500).json({ message: "Internal server error" });
		}
	},

	async getAllProduct(req, res) {
		try {
			const product = await ProductSchema.find();
			if (!product) {
				return res.status(404).json({ message: "Product not found" });
			}
			return res.status(200).json(product);
		} catch (error) {
			res.status(500).json({ message: "Internal server error" });
		}
	},

	async updateProduct(req, res) {
		try {
			const { id } = req.params;
			const updatedProduct = await ProductSchema.findByIdAndUpdate(
				id,
				req.body,
				{
					new: true,
					runValidators: true,
				},
			);
			if (!updatedProduct) {
				return res.status(404).json({ message: "Product not found" });
			}
			return res.status(200).json({
				message: "Product updated successfully",
				data: updatedProduct,
			});
		} catch (error) {
			res.status(500).json({ message: "Internal server error" });
		}
	},

	async deleteProduct(req, res) {
		try {
			const { id } = req.params;
			const removeProduct = await ProductSchema.findByIdAndDelete(id, req.body);
			if (!removeProduct) {
				return res.status(404).json({ message: "Product not found" });
			}
			return res.status(200).json({ message: "Product deleted successfully" });
		} catch (error) {
			console.log(error);

			res.status(500).json({ message: "Internal server error" });
		}
	},
};

export default productController;
