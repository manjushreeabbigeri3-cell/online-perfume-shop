const mongoose = require("mongoose");
const Product = require("./models/Product");

mongoose.connect("mongodb://127.0.0.1:27017/perfumeShop")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const products = [
  {
      id: 1,
      name: "Dior Sauvage",
      price: 8500,
      image: "https://tse4.mm.bing.net/th/id/OIP.CTDboYqfzdKXyMRPcDJanAHaIs?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 2,
      name: "Chanel No.5",
      price: 9500,
      image: "https://tse3.mm.bing.net/th/id/OIP.1QND9vYWBXNdPsgD2eP3HAHaHa?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 3,
      name: "Gucci Bloom",
      price: 7000,
      image: "https://tse4.mm.bing.net/th/id/OIP.7corMIPCDs3WkAVb6hywSwHaHa?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 4,
      name: "Creed Aventus",
      price: 850,
      image: "https://tse1.mm.bing.net/th/id/OIP.yr8H__iYD4yY8L5W7Csj6AHaE7?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 5,
      name: "Paco Rabanne 1 Millon",
      price: 500,
      image: "https://tse1.mm.bing.net/th/id/OIP.n34fq7a-Lo5H4GzYNovjSQHaHa?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 6,
      name: "Bella Vita",
      price: 450,
      image: "https://tse3.mm.bing.net/th/id/OIP.RVg5B13zofsIR5CxoOamFwHaE8?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 7,
      name: "VOKKA",
      price: 900,
      image: "https://tse1.mm.bing.net/th/id/OIP.FcAaRweZzqjhS5zq2B1_FgHaHa?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 8,
      name: "Byreda Gypsy Water",
      price: 1150,
      image: "https://tse2.mm.bing.net/th/id/OIP.bGZ7b5RGbQ_kOZFOau8WJAHaHa?pid=Api&P=0&h=180",
      category:"women"
    },
    {
      id: 9,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 10,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"men"
    },
    {
      id: 11,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"women"
    },
    {
      id: 12,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"women"
    },
    {
      id: 13,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"women"
    },
    {
      id: 14,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"women"
    },
    {
      id: 15,
      name: "BELLAVITA",
      price: 750,
      image: "https://tse2.mm.bing.net/th/id/OIP.zgjbrVk9_Vac2bJ1l9Yr_AHaJ1?pid=Api&P=0&h=180",
      category:"women"
    }
];

const seedData = async () => {
  try {
    await Product.deleteMany(); // optional (clear old data)
    await Product.insertMany(products);

    console.log("✅ Products inserted");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
};

seedData();