import { useMemo, useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Apex Gaming Laptop", category: "Laptop", brand: "Apex", price: 1299, wireless: true, rgb: true },
  { id: 2, name: "Nova Work Laptop", category: "Laptop", brand: "Nova", price: 899, wireless: true, rgb: false },
  { id: 3, name: "Titan Gaming PC", category: "Gaming PC", brand: "Titan", price: 1599, wireless: false, rgb: true },
  { id: 4, name: "Apex Starter PC", category: "Gaming PC", brand: "Apex", price: 999, wireless: false, rgb: true },
  { id: 5, name: "Nova 27-inch Monitor", category: "Monitor", brand: "Nova", price: 249, wireless: false, rgb: false },
  { id: 6, name: "Titan Curved Monitor", category: "Monitor", brand: "Titan", price: 399, wireless: false, rgb: true },
  { id: 7, name: "Apex Mechanical Keyboard", category: "Keyboard", brand: "Apex", price: 119, wireless: false, rgb: true },
  { id: 8, name: "Nova Wireless Keyboard", category: "Keyboard", brand: "Nova", price: 89, wireless: true, rgb: false },
  { id: 9, name: "Titan Gaming Mouse", category: "Mouse", brand: "Titan", price: 69, wireless: true, rgb: true },
  { id: 10, name: "Apex Precision Mouse", category: "Mouse", brand: "Apex", price: 49, wireless: false, rgb: false },
  { id: 11, name: "Nova Wireless Headset", category: "Headset", brand: "Nova", price: 129, wireless: true, rgb: false },
  { id: 12, name: "Titan RGB Headset", category: "Headset", brand: "Titan", price: 149, wireless: true, rgb: true },
];

function App() {
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [price, setPrice] = useState("All");
  const [rgbOnly, setRgbOnly] = useState(false);
  const [wirelessOnly, setWirelessOnly] = useState(false);
  const [cart, setCart] = useState([]);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [surveySent, setSurveySent] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = category === "All" || product.category === category;
      const brandMatch = brand === "All" || product.brand === brand;
      const rgbMatch = !rgbOnly || product.rgb;
      const wirelessMatch = !wirelessOnly || product.wireless;

      let priceMatch = true;
      if (price === "Under $100") priceMatch = product.price < 100;
      if (price === "$100-$500") priceMatch = product.price >= 100 && product.price <= 500;
      if (price === "$500+") priceMatch = product.price > 500;

      return categoryMatch && brandMatch && rgbMatch && wirelessMatch && priceMatch;
    });
  }, [category, brand, price, rgbOnly, wirelessOnly]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  function removeFromCart(index) {
    setCart(cart.filter((_, i) => i !== index));
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();

    if (checkoutStep < 3) {
      setCheckoutStep(checkoutStep + 1);
    } else {
      setOrderComplete(true);
      setCheckoutStep(4);
    }
  }

  function submitSurvey(e) {
    e.preventDefault();
    setSurveySent(true);
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home">Gunin Tech Store</a>
          <div className="navbar-nav ms-auto">
            <a className="nav-link" href="#products">Products</a>
            <a className="nav-link" href="#cart">Cart</a>
            <a className="nav-link" href="#checkout">Checkout</a>
            <a className="nav-link" href="#survey">Survey</a>
          </div>
        </div>
      </nav>

      <header id="home" className="hero">
        <div className="container text-center">
          <h1>Gunin Tech Store</h1>
          <p>Gaming gear, laptops, monitors, and accessories for students, creators, and gamers.</p>
          <p className="deal-text">Summer Tech Sale: save on selected gaming setups today!</p>
          <a href="#products" className="btn btn-danger btn-lg">Shop Deals</a>
        </div>
      </header>

      <section id="products" className="container py-5">
        <h2 className="section-title">Explore Products</h2>
        <p className="text-center mb-4">
          Use the filters to narrow down products by category, brand, price, and features.
        </p>

        <div className="row">
          <aside className="col-lg-3 mb-4">
            <div className="filter-box">
              <h5>Faceted Search</h5>

              <label>Category</label>
              <select className="form-select mb-3" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                <option>Laptop</option>
                <option>Gaming PC</option>
                <option>Monitor</option>
                <option>Keyboard</option>
                <option>Mouse</option>
                <option>Headset</option>
              </select>

              <label>Brand</label>
              <select className="form-select mb-3" value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option>All</option>
                <option>Apex</option>
                <option>Nova</option>
                <option>Titan</option>
              </select>

              <label>Price</label>
              <select className="form-select mb-3" value={price} onChange={(e) => setPrice(e.target.value)}>
                <option>All</option>
                <option>Under $100</option>
                <option>$100-$500</option>
                <option>$500+</option>
              </select>

              <div className="form-check">
                <input className="form-check-input" type="checkbox" checked={rgbOnly} onChange={(e) => setRgbOnly(e.target.checked)} />
                <label className="form-check-label">RGB only</label>
              </div>

              <div className="form-check">
                <input className="form-check-input" type="checkbox" checked={wirelessOnly} onChange={(e) => setWirelessOnly(e.target.checked)} />
                <label className="form-check-label">Wireless only</label>
              </div>
            </div>
          </aside>

          <div className="col-lg-9">
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-md-6 col-xl-4" key={product.id}>
                  <div className="product-card">
                    <div className="product-icon">
                      {product.category === "Laptop" && "💻"}
                      {product.category === "Gaming PC" && "🖥️"}
                      {product.category === "Monitor" && "📺"}
                      {product.category === "Keyboard" && "⌨️"}
                      {product.category === "Mouse" && "🖱️"}
                      {product.category === "Headset" && "🎧"}
                    </div>

                    <h5>{product.name}</h5>
                    <p>{product.brand} • {product.category}</p>
                    <p>
                      {product.rgb ? "RGB lighting" : "Minimal design"} •{" "}
                      {product.wireless ? "Wireless" : "Wired"}
                    </p>
                    <strong>${product.price}</strong>

                    <button className="btn btn-danger w-100 mt-3" onClick={() => addToCart(product)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}

              {filteredProducts.length === 0 && (
                <p>No products match these filters. Try changing your search options.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="cart" className="cart-section py-5">
        <div className="container">
          <h2 className="section-title">Cart</h2>

          {cart.length === 0 ? (
            <p className="text-center">Your cart is empty. Add a product to begin checkout.</p>
          ) : (
            <div className="cart-box">
              {cart.map((item, index) => (
                <div className="cart-row" key={`${item.id}-${index}`}>
                  <span>{item.name}</span>
                  <strong>${item.price}</strong>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(index)}>
                    Remove
                  </button>
                </div>
              ))}

              <h4 className="mt-3">Total: ${total}</h4>
              <a href="#checkout" className="btn btn-danger mt-2">Proceed to Checkout</a>
            </div>
          )}
        </div>
      </section>

      <section id="checkout" className="container py-5">
        <h2 className="section-title">Checkout</h2>

        <div className="stepper">
          <span className={checkoutStep >= 1 ? "active-step" : ""}>1. Cart</span>
          <span className={checkoutStep >= 2 ? "active-step" : ""}>2. Shipping</span>
          <span className={checkoutStep >= 3 ? "active-step" : ""}>3. Payment</span>
          <span className={checkoutStep >= 4 ? "active-step" : ""}>4. Confirmation</span>
        </div>

        {!orderComplete ? (
          <form className="checkout-box" onSubmit={handleCheckoutSubmit}>
            {checkoutStep === 1 && (
              <>
                <h5>Review Cart</h5>
                <p>You have {cart.length} item(s) in your cart. Total: ${total}</p>
                <button className="btn btn-danger" disabled={cart.length === 0}>
                  Continue to Shipping
                </button>
              </>
            )}

            {checkoutStep === 2 && (
              <>
                <h5>Shipping Information</h5>
                <input className="form-control mb-3" placeholder="Full Name" required />
                <input className="form-control mb-3" placeholder="Address" required />
                <input className="form-control mb-3" placeholder="Email" type="email" required />
                <button className="btn btn-danger">Continue to Payment</button>
              </>
            )}

            {checkoutStep === 3 && (
              <>
                <h5>Payment Information</h5>
                <input className="form-control mb-3" placeholder="Card Number" required />
                <input className="form-control mb-3" placeholder="Expiry Date" required />
                <input className="form-control mb-3" placeholder="CVV" required />
                <button className="btn btn-danger">Place Order</button>
              </>
            )}
          </form>
        ) : (
          <div className="confirmation-box">
            <h4>Order Confirmed</h4>
            <p>Your order has been placed successfully. Thank you for shopping with Gunin Tech Store.</p>
          </div>
        )}
      </section>

      <section id="survey" className="survey-section py-5">
        <div className="container">
          <h2 className="section-title">Quick Feedback</h2>
          <p className="text-center">
            How was your shopping experience? Your feedback helps improve the store.
          </p>

          <form className="checkout-box" onSubmit={submitSurvey}>
            <label>Rating</label>
            <select className="form-select mb-3" required>
              <option>5 - Excellent</option>
              <option>4 - Good</option>
              <option>3 - Okay</option>
              <option>2 - Poor</option>
              <option>1 - Bad</option>
            </select>

            <label>Comments</label>
            <textarea className="form-control mb-3" rows="4" placeholder="What worked well? What could be better?"></textarea>

            <button className="btn btn-danger">Submit Feedback</button>
          </form>

          {surveySent && (
            <div className="confirmation-box mt-3">
              Thanks for your feedback!
            </div>
          )}
        </div>
      </section>

      <footer className="bg-dark text-white text-center py-4">
        <p className="mb-1">© 2026 Gunin Walia | SEG3125 Portfolio</p>
        <p className="mb-1">Computer Science Student | University of Ottawa</p>
        <p className="mb-0">gunin17.walia@gmail.com | github.com/Gunin-17w | linkedin.com/in/gwa6</p>
      </footer>
    </>
  );
}

export default App;