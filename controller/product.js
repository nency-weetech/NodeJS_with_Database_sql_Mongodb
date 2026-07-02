
import mongoose from "mongoose";
import Product from "../models/product.js";

export const getShopPage = async (req, res, next) => {
  try {
    const products = await Product.find().populate('userId', 'username');

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const addProduct = async (req, res, next) => {
  try {
    const { title, price, description, imageUrl } = req.body;

    if (!title || !price) {
      return res
        .status(400)
        .json({ success: false, error: "Title and Price are required" });
    }

    const newProduct = new Product({
      title: title,
      price: price,
      description: description,
      imageUrl: imageUrl,
      userId : req.user._id
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      data: newProduct,
      message: "Product is added successfully",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const id = req.params.id;

    const product = await Product.findById(id);

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const id = req.params.id;

    const { title, price, description, imageUrl } = req.body;

    const newProduct = await Product.findByIdAndUpdate(
      id,
      {
        title: title,
        price: price,
        description: description,
        imageUrl: imageUrl,
      },
      {
        new: true,
      },
    );

    if (newProduct === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product updated",
      data: newProduct,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const deleteProd = async (req, res, next) => {
  try {
    const id = req.params.id;

    const product = await Product.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Product deleted Successfully",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
