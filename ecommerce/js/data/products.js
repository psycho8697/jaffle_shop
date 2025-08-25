export const products = [
  { id: "p-101", title: "Wireless Headphones", description: "Noise-cancelling over-ear headphones with 30h battery.", category: "Audio", price: 129.99, image: "https://via.placeholder.com/640x480?text=Headphones" },
  { id: "p-102", title: "Smartwatch Pro", description: "Fitness tracking, GPS, and heart-rate monitoring.", category: "Wearables", price: 199.00, image: "https://via.placeholder.com/640x480?text=Smartwatch" },
  { id: "p-103", title: "4K Action Camera", description: "Waterproof action cam with stabilization.", category: "Cameras", price: 249.50, image: "https://via.placeholder.com/640x480?text=Action+Cam" },
  { id: "p-104", title: "Bluetooth Speaker", description: "Compact speaker with rich bass.", category: "Audio", price: 59.99, image: "https://via.placeholder.com/640x480?text=Speaker" },
  { id: "p-105", title: "Ergonomic Mouse", description: "Comfort grip with programmable buttons.", category: "Accessories", price: 39.95, image: "https://via.placeholder.com/640x480?text=Mouse" },
  { id: "p-106", title: "Mechanical Keyboard", description: "RGB backlit mechanical keyboard.", category: "Accessories", price: 89.00, image: "https://via.placeholder.com/640x480?text=Keyboard" },
  { id: "p-107", title: "Mirrorless Camera", description: "APS-C sensor with 24MP and fast AF.", category: "Cameras", price: 799.00, image: "https://via.placeholder.com/640x480?text=Camera" },
  { id: "p-108", title: "USB-C Hub", description: "7-in-1 hub with HDMI and PD.", category: "Accessories", price: 29.99, image: "https://via.placeholder.com/640x480?text=USB-C+Hub" }
];

export function getCategories() {
  const set = new Set(products.map(p => p.category));
  return Array.from(set).sort();
}
