import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import type { Product } from "../types/Product";


function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;

    api.get(`/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [id]);

  if (!product) return <p>Carregando...</p>;
  return (
    <div>
      <h1>{product.title}</h1>
      <p className="value">Preço: R$ {product.price.toFixed(2)}</p>
      <p>{product.description}</p>
      <img src={product.thumbnail} alt={product.title} width="400" />
      <button onClick={() => navigate("/")}>
        Voltar para produtos
      </button>
    </div>
  );
}

export default ProductDetail;