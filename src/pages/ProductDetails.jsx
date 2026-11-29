import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data) {
          setError("Product not found");
        } else {
          setProduct(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Something went wrong");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="details">
      <button onClick={() => navigate(-1)}>Back</button>
      <img src={product.image} alt={product.title} />
      <h1>{product.title}</h1>
      <p>Category: {product.category}</p>
      <p>{product.description}</p>
      <h2>${product.price}</h2>
    </div>
  );
}

export default ProductDetails;
