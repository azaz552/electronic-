import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function ProductList() {
  const products = useSelector(s => s.products.list);

  return (
    <div className="container">
      <h1>Produits</h1>

      <div style={{ display: "flex", gap: 30 }}>
        {products.map(p => (
          <Link key={p.id} to={`/product/${p.id}`}>
            <div>
              <img src={p.image} width="150" />
              <h3>{p.name}</h3>
              <p>{p.price} DH</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
