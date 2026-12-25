import 'dotenv/config';
import path from 'path';
import { v2 as cloudinary } from "cloudinary";
import mongoose from "mongoose";

import Product from '../models/product.js';
import { products } from './seedData.js';
import connectCloudinary from '../config/cloudinary.js';
import connectDB from '../config/mongodb.js';


const IMAGE_DIR = path.resolve("seed/images");

const uploadImage = async (fileName) => {
    const result = await cloudinary.uploader.upload(path.join(IMAGE_DIR, fileName), {
        resource_type: "image",
        public_id: `seed/${path.parse(fileName).name}`,
        overwrite: true,
    })
    return result.secure_url;
}

const seed = async () => {
    console.log("Seeding database...")
    await connectDB();
    connectCloudinary();

    const docs = [];
    for (const p of products) {
        const images = await Promise.all(p.image.map(uploadImage));
        docs.push({
            name: p.name,
            description: p.description,
            price: p.price,
            category: p.category,
            subCategory: p.subCategory,
            sizes: p.sizes,
            bestseller: p.isBestseller,
            images,
            date: Date.now(),
        })
        console.log(`Uploaded: ${p.name}`);
    }

    await Product.deleteMany({});
    const inserted = await Product.insertMany(docs);
    console.log(`Seeded ${inserted.length} products`);

    await mongoose.disconnect();
}

seed()
    .then(() => console.log("Seeding complete"))
    .catch((error) => {
        console.log(`Seed failed: ${error}`)
        process.exit(1);
    })
