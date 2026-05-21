const Product = require('../models/Product');

// @desc    Fetch all products with pagination, search, sorting, and filtering
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const pageSize = Number(req.query.pageSize) || 12;
    const page = Number(req.query.pageNumber) || 1;
    
    // Search by keyword (regex partial match)
    const keyword = req.query.keyword
      ? { name: { $regex: req.query.keyword, $options: 'i' } }
      : {};

    // Filters
    let filters = { ...keyword };
    if (req.query.category) filters.category = req.query.category;
    if (req.query.brand) filters.brand = { $regex: req.query.brand, $options: 'i' };
    
    // Price range filtering
    if (req.query.minPrice || req.query.maxPrice) {
      filters.price = {};
      if (req.query.minPrice) filters.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filters.price.$lte = Number(req.query.maxPrice);
    }

    // Rating filter
    if (req.query.rating) {
      filters.averageRating = { $gte: Number(req.query.rating) };
    }

    // Availability filter
    if (req.query.inStock === 'true') {
      filters.totalStock = { $gt: 0 };
    } else if (req.query.inStock === 'false') {
      filters.totalStock = 0;
    }

    // Sorting
    let sortObj = { createdAt: -1 }; // Default: Newest
    if (req.query.sort) {
      if (req.query.sort === 'price_asc') sortObj = { price: 1 };
      else if (req.query.sort === 'price_desc') sortObj = { price: -1 };
      else if (req.query.sort === 'rating') sortObj = { averageRating: -1 };
    }

    const count = await Product.countDocuments({ ...filters });
    const products = await Product.find({ ...filters })
      .sort(sortObj)
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({
      success: true,
      products,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const product = new Product({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      brand: req.body.brand,
      category: req.body.category,
      totalStock: req.body.totalStock || 0,
      variants: req.body.variants || [],
      images: req.body.images || [],
    });

    const createdProduct = await product.save();
    res.status(201).json({ success: true, product: createdProduct });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = req.body.name || product.name;
      product.price = req.body.price || product.price;
      product.description = req.body.description || product.description;
      product.brand = req.body.brand || product.brand;
      product.category = req.body.category || product.category;
      if (req.body.variants) product.variants = req.body.variants;
      if (req.body.images) product.images = req.body.images;
      if (req.body.totalStock !== undefined) product.totalStock = req.body.totalStock;

      const updatedProduct = await product.save();
      res.json({ success: true, product: updatedProduct });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: req.params.id });
      res.json({ success: true, message: 'Product removed' });
    } else {
      res.status(404);
      throw new Error('Product not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Upload product image
// @route   POST /api/products/upload
// @access  Private/Admin
const uploadProductImage = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error('No image file provided');
    }
    
    // req.file contains the Cloudinary info (e.g., path = URL, filename = public_id)
    res.status(200).json({
      success: true,
      image: {
        url: req.file.path,
        public_id: req.file.filename,
        altText: req.body.altText || ''
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
};

const csv = require('csvtojson');

// @desc    Bulk upload products via CSV
// @route   POST /api/products/bulk
// @access  Private/Admin
const bulkUploadProducts = async (req, res, next) => {
  try {
    if (!req.file || !req.file.buffer) {
      res.status(400);
      throw new Error('Please upload a CSV file');
    }

    const jsonArray = await csv().fromString(req.file.buffer.toString('utf-8'));
    
    if (!jsonArray || jsonArray.length === 0) {
      res.status(400);
      throw new Error('CSV is empty or invalid');
    }

    const productsToInsert = jsonArray.map((row) => ({
      name: row.name,
      price: Number(row.price),
      description: row.description,
      brand: row.brand,
      category: row.category,
      totalStock: Number(row.totalStock) || 0,
      variants: row.variants ? JSON.parse(row.variants) : [],
      images: row.images ? JSON.parse(row.images) : [],
    }));

    const result = await Product.insertMany(productsToInsert);

    res.status(201).json({
      success: true,
      count: result.length,
      message: `${result.length} products added successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports.bulkUploadProducts = bulkUploadProducts;
