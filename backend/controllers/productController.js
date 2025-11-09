const sql = require("../config/db");

const getProducts = async (req, res) => {
  try {
    const products = await sql`SELECT * FROM products
    ORDER BY created_at DESC`;
    console.log("fetched products", products);
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.log("Error get products", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const createProduct = async (req, res) => {
  const product = req.body;
  if (!product.name || !product.price || !product.image) {
    res
      .status(400)
      .json({ success: false, message: "All fields are required" });
    return;
  }
  try {
    const newProduct = await sql`INSERT INTO products (name,price,image)
              VALUES (${product.name}, ${product.price}, ${product.image})
              RETURNING *
              `;
    console.log("new product", newProduct);
    res.status(201).json({ success: true, data: newProduct[0] }); // response back to the client
  } catch (error) {
    console.log("Error create product", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await sql`SELECT * FROM products 
                              WHERE id=${id}`;
    if (product.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    console.log("fetched product", product);
    res.status(200).json({ success: true, data: product[0] });
  } catch (error) {
    console.log("Error get product", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, image } = req.body;
  try {
    const updatedProduct = await sql`UPDATE products
                                    SET name=${name}, price=${price}, image=${image}
                                    WHERE id=${id}
                                    RETURNING *
                                    `;
    if (updatedProduct.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    console.log("updated product", updatedProduct);
    res.status(200).json({ success: true, data: updatedProduct[0] });
  } catch (error) {
    console.log("Error update product", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProduct =
      await sql`DELETE FROM products WHERE id=${id} RETURNING *`;
    if (deletedProduct.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    console.log("deleted product", deletedProduct);
    res.status(200).json({ success: true, data: deletedProduct[0] });
  } catch (error) {
    console.log("Error deleting product", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
