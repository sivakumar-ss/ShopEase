import React from "react";
import "../styles/Homepage.css";

const categories = [
  { name: "Mobiles", image: "/assets/Mobiles/1.jpg" },
  { name: "Computers", image: "/assets/Computers/1.jpg" },
  { name: "TV", image: "/assets/TV/1.jpg" },
  { name: "Kitchen", image: "/assets/Kitchen/1.jpg" },
  { name: "Furniture", image: "/assets/Furniture/1.jpg" },
  { name: "Books", image: "/assets/Books/1.jpg" },
  { name: "Men Wear", image: "/assets/MenWear/1.jpg" },
  { name: "Women", image: "/assets/Woman/1.jpg" },
  { name: "Ac", image: "/assets/Ac/1.jpg" },
  
];

const HomePage = () => {
  return (
    <div className="home">

      {/* Banner */}
      <div className="banner">
        <img src="/assets/banner1.jpg" alt="banner" />
      </div>

      {/* Categories */}
      <h2 className="title">Shop by Category</h2>

      <div className="category-grid">
        {categories.map((cat, index) => (
          <div className="category-card" key={index}>
            <img src={cat.image} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default HomePage;