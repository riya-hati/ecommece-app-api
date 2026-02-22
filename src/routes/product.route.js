// import { Router } from "express";
import express from "express";
import productController from "../controller/productController.js";

const router = express.Router();
router.post("/add", productController.addProduct);
router.get("/view-all", productController.getAllProduct);
router.put("/update/:id", productController.updateProduct);
router.delete("/remove/:id", productController.deleteProduct);

export default router;
