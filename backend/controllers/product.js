import { v2 as cloudinary } from "cloudinary";
import Product from "../models/product.js";


const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;

        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined);

        // Stores image urls and stores them in imagesUrl
        const imagesUrl = await Promise.all(
            images.map(async (item) => {
                const result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });
                // images url array
                return result.secure_url;
            })
        )

        // console.log('---PRODUCT DETAILS---', { name, description, price, category, subCategory, sizes, bestseller });

        const productData = {
            name,
            description,
            price: Number(price),
            category,
            subCategory,
            bestseller: bestseller === "true" ? true : false,
            sizes: JSON.parse(sizes),
            images: imagesUrl,
            date: Date.now(),
        }

        const product = new Product(productData);
        await product.save();

        res.json({ success: true, msg: "Product added" });
    } catch (error) {
        console.log(`-----ERROR ADDING PRODUCT-----\n${error}`);
        res.json({ success: false, msg: error.message });
    }
}

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json({ success: true, products, msg: "Products received" });
    } catch (error) {
        console.log(`-----ERROR RETRIEVING ALL PRODUCTS-----\n${error}`);
        res.json({ success: false, msg: error.message });
    }
}

const deleteAllProducts = async (req, res) => {
    try {
        const products = await Product.deleteMany({});
        res.json({success: true, msg: `Delete ALL products: ${products.deletedCount}`});
    } catch (error) {
        console.log(`-----ERROR DELETING ALL PRODUCTS-----\n${error}`);
        res.json({ success: false, msg: error.message });
    }
}

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        res.json({ success: true, msg: `Deleted ${product.name}`, id: product.id });
    } catch (error) {
        console.log(`-----ERROR DELETING PRODUCT-----\n${error}`);
        res.json({ success: false, msg: error.message });
    }
}

const getProduct = async (req, res) => {
    try {
        const { id: productId } = req.params;
        const product = await Product.findById(productId);
        res.json({ success: true, product });
    } catch (error) {
        console.log(`-----ERROR RETRIEVING PRODUCT-----\n${error}`);
        res.json({ success: false, msg: error.message });
    }
}

export { addProduct, getAllProducts, getProduct, deleteProduct, deleteAllProducts };
