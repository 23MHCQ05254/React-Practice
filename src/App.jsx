import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CardComponent from './CardComponent'
import Myimage from "./assets/react.svg"
import "./CardComponent.css"

function App() {

  const MyList = [
    {
      image: Myimage, 
      name: "Lenovo IdeaPad Slim 5",
      price: 55000,
      description: "14-inch FHD, Ryzen 5, 16GB RAM, 512GB SSD",
      category: "Laptop",
      rating: 4.3,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "Dell Inspiron 15",
      price: 60000,
      description: "15.6-inch, Intel i5 12th Gen, 16GB RAM, 1TB SSD",
      category: "Laptop",
      rating: 4.5,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "HP Pavilion x360",
      price: 65000,
      description: "Touchscreen convertible, Intel i7, 16GB RAM, 512GB SSD",
      category: "Laptop",
      rating: 4.2,
      inStock: false,
    },
    {
      image: Myimage, 
      name: "Apple MacBook Air M2",
      price: 115000,
      description: "13-inch Retina, M2 chip, 8GB RAM, 512GB SSD",
      category: "Laptop",
      rating: 4.8,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "Samsung Galaxy S23",
      price: 79999,
      description: "6.1-inch Dynamic AMOLED, Snapdragon 8 Gen 2, 128GB",
      category: "Smartphone",
      rating: 4.7,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "iPhone 14 Pro",
      price: 129999,
      description: "6.1-inch Super Retina XDR, A16 Bionic, 256GB",
      category: "Smartphone",
      rating: 4.9,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "Sony WH-1000XM5",
      price: 29999,
      description: "Wireless Noise Cancelling Headphones, 30hr battery",
      category: "Headphones",
      rating: 4.6,
      inStock: true,
    },
    {
      image: Myimage, 
      name: "Logitech MX Master 3S",
      price: 8999,
      description: "Ergonomic Wireless Mouse, Fast Scrolling, USB-C",
      category: "Accessory",
      rating: 4.8,
      inStock: true,
    },
  ];


  return (
    <>
    {/* this is for displaying the cards -running a loop inside the cardcomponent */}
      {/* <CardComponent /> */}

      <div className="parent">
          {MyList.map((ele)=> (
            <CardComponent Data={ele} />
          ))}
      </div>

    </>
  );
}

export default App;
