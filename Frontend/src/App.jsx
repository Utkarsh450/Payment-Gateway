import { useState } from "react";
import "./App.css";

const sampleProduct = {
  image:
    "https://images.unsplash.com/photo-1609670441507-478e600fbeb1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGFzdHklMjBmb29kfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=1000",
  title: "Food",
  description: "This is a very tasty food",
  price: { amount: 100000, currency: "INR" },
  category: "Food",
};

const formatPrice = (amount, currency) => {
  // assume amount is paise-like or smallest unit; we'll format as rupees if INR
  if (currency === "INR") {
    const rupees = (amount / 100).toFixed(2);
    return `₹${rupees}`;
  }
  return `${amount} ${currency}`;
};

const App = () => {
  const [product] = useState(sampleProduct);

  const handleBuy = () => {
    // small placeholder for buy action
    alert(`Proceeding to buy: ${product.title} — ${formatPrice(product.price.amount, product.price.currency)}`);
  };

  return (
    <div className="app-root">
      <article className="card" role="article" aria-label={product.title}>
        <div
          className="card__media"
          style={{ backgroundImage: `url(${product.image})` }}
        />

        <div className="card__body">
          <div className="card__title-row">
            <h3 className="card__title">{product.title}</h3>
            <div className="card__category">{product.category}</div>
          </div>

          <p className="card__desc">{product.description}</p>

          <div className="card__price-row">
            <div className="price">{formatPrice(product.price.amount, product.price.currency)}</div>
            <div className="actions">
              <button className="btn-ghost" aria-label="Add to wishlist">♡</button>
              <button className="btn-buy" onClick={handleBuy} aria-label="Buy now">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default App;