import mongoose from 'mongoose';
import 'dotenv/config';
import productModel from './models/productModel.js';

const connectDB = async () => {
    await mongoose.connect(`${process.env.MONGODB_URI}/e-commerce`);
    console.log('DB connected');
};

const skincareProducts = [
    {
        name: "Hydrating Face Serum",
        description: "Intensive hydration serum with hyaluronic acid. Provides deep moisture and plumps skin. Suitable for all skin types.",
        price: 45,
        image: ["https://images.pexels.com/photos/7428100/pexels-photo-7428100.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Serum",
        subCategory: "Face",
        sizes: ["30ml", "50ml"],
        bestSeller: true,
        date: Date.now()
    },
    {
        name: "Vitamin C Brightening Cream",
        description: "Brightening face cream with vitamin C and antioxidants. Reduces dark spots and evens skin tone.",
        price: 38,
        image: ["https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Moisturizer",
        subCategory: "Face",
        sizes: ["50ml", "100ml"],
        bestSeller: true,
        date: Date.now()
    },
    {
        name: "Gentle Foaming Cleanser",
        description: "Soft foaming cleanser for daily use. Removes impurities without stripping natural oils. pH balanced formula.",
        price: 28,
        image: ["https://images.pexels.com/photos/7428101/pexels-photo-7428101.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Cleanser",
        subCategory: "Face",
        sizes: ["150ml", "250ml"],
        bestSeller: false,
        date: Date.now()
    },
    {
        name: "Retinol Night Cream",
        description: "Anti-aging night cream with retinol. Reduces fine lines and wrinkles. Promotes cell renewal overnight.",
        price: 55,
        image: ["https://images.pexels.com/photos/3018840/pexels-photo-3018840.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Moisturizer",
        subCategory: "Night Care",
        sizes: ["50ml"],
        bestSeller: true,
        date: Date.now()
    },
    {
        name: "SPF 50 Sunscreen",
        description: "Broad spectrum sun protection. Lightweight, non-greasy formula. Water resistant for 80 minutes.",
        price: 32,
        image: ["https://images.pexels.com/photos/7428095/pexels-photo-7428095.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Sunscreen",
        subCategory: "Face",
        sizes: ["75ml"],
        bestSeller: false,
        date: Date.now()
    },
    {
        name: "Niacinamide Serum",
        description: "10% Niacinamide serum for pore refinement. Minimizes appearance of pores and controls oil production.",
        price: 42,
        image: ["https://images.pexels.com/photos/7428094/pexels-photo-7428094.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Serum",
        subCategory: "Face",
        sizes: ["30ml"],
        bestSeller: true,
        date: Date.now()
    },
    {
        name: "Exfoliating Toner",
        description: "AHA/BHA exfoliating toner. Gently removes dead skin cells and unclogs pores. Use 2-3 times per week.",
        price: 35,
        image: ["https://images.pexels.com/photos/3018841/pexels-photo-3018841.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Toner",
        subCategory: "Face",
        sizes: ["200ml"],
        bestSeller: false,
        date: Date.now()
    },
    {
        name: "Eye Cream with Peptides",
        description: "Targeted eye cream with peptides. Reduces dark circles and puffiness. Smooths fine lines around eyes.",
        price: 48,
        image: ["https://images.pexels.com/photos/7428102/pexels-photo-7428102.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Eye Care",
        subCategory: "Eyes",
        sizes: ["15ml"],
        bestSeller: true,
        date: Date.now()
    },
    {
        name: "Hydrating Sheet Mask Pack",
        description: "Set of 5 hydrating sheet masks. Infused with essence for instant moisture boost. Perfect for weekly pampering.",
        price: 25,
        image: ["https://images.pexels.com/photos/3018839/pexels-photo-3018839.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Mask",
        subCategory: "Treatment",
        sizes: ["5 Pack", "10 Pack"],
        bestSeller: false,
        date: Date.now()
    },
    {
        name: "Micellar Cleansing Water",
        description: "Gentle micellar water for makeup removal. No rinse formula. Suitable for sensitive skin.",
        price: 22,
        image: ["https://images.pexels.com/photos/7428096/pexels-photo-7428096.jpeg?auto=compress&cs=tinysrgb&w=500"],
        category: "Cleanser",
        subCategory: "Makeup Remover",
        sizes: ["250ml", "500ml"],
        bestSeller: false,
        date: Date.now()
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();
        
        // Clear existing products
        await productModel.deleteMany({});
        console.log('Cleared existing products');
        
        // Insert new products
        await productModel.insertMany(skincareProducts);
        console.log('Successfully added skincare products!');
        
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
