import { where } from "sequelize";
import Product from "../models/product.js";

export const getShopPage = async (req, res, next) => {
  try {
    //const products = await Product.fetchAll()

    const products = await Product.findAll();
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

    //use sequelize
    const product = req.user.createProduct({ title, price, description, imageUrl });


    //using own function creating inside product model

    // const newProduct = new Product(
    //   null,
    //   title,
    //   price,
    //   description,
    //   imageUrl,
    // );

    // await newProduct.save();

    res.status(201).json({
      success: true,
      data: (await product).toJSON(),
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

    //const product = await Product.findById(id);

    const product = await Product.findByPk(id);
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
    //const product = new Product(id, title, price, description, imageUrl);
    // const result = await product.updateProd();

    const updatedProduct = await Product.update(
      {
        title,
        price,
        description,
        imageUrl,
      },
      {
        where: { id: id },
      },
    );

    if (updatedProduct === 0) {
      return res
        .status(404)
        .json({ success: false, error: "Product not found" });
    }
    res.status(200).json({
      success: true,
      message: "Product updated",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};

export const deleteProd = async (req, res, next) => {
  try {
    const id = req.params.id;

    //const product = await Product.deleteProd(id);

    await Product.destroy({ where: { id: id } });

    res.status(200).json({
      success: true,
      message: "Product deleted Successfully",
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, error: "Server Error" });
  }
};
