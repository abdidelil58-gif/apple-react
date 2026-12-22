
import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList() {
  const products = [
    {
      id: 1,
      name: "iPad Pro",
      description: "Powerful and advanced tablet",
      price: "$999"
    },
    {
      id: 2,
      name: "MacBook Air",
      description: "Lightweight and powerful laptop",
      price: "$1099"
    },
    {
      id: 3,
      name: "iPhone 11 Pro",
      description: "Pro cameras and performance",
      price: "$599"
    },
    {
      id: 4,
      name: "Apple Watch",
      description: "Smart watch for everyday use",
      price: "$399"
    }
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductList;
