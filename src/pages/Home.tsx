import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import type { Product } from "../types/Product";

function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api.get("/products")
      .then((response) => {
        setProducts(response.data.products);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div className="hero-container">
      <h1>Produtos</h1>

      {products.map((product) => (
        <div className="prod-container" key={product.id}>
          <h3>{product.title}</h3>
          <p>R${product.price} </p>
          <img src={product.thumbnail} alt={product.title} width={300} />
          <Link to={`/product/${product.id}`}>
            Ver detalhes
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;