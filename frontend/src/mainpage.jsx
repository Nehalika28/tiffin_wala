
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./mainpage.css";

export default function Mainpage() {
  const [showContent, setShowContent] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mainpage">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">🍱</span>
          <span>Tiffin Wala</span>
        </div>

        <div className="nav-tagline">
          Fresh • Homemade • Delivered
        </div>
      </nav>

      <section className="hero">
        <div className="tiffin-container">
          <img
            src="/Tiffin01.png"
            alt="Tiffin Wala food box"
            className="tiffin-image"
          />
         
        </div>
        <div className={`hero-content ${showContent ? "show" : ""}`}>
          <span className="eyebrow">
            WELCOME TO TIFFIN WALA
          </span>

          <h1>
            Ghar jaisa khana,
            <br />
            <span>ab aapke darwaze par.</span>
          </h1>

          <p className="description">
            Your search for fresh, homemade and delicious food
            ends here. Find your perfect tiffin service or bring
            your food business online with us.
          </p>

          <div className="role-heading">
            <span>Let's get started!</span>
            <p>Tell us how you want to use Tiffin Wala.</p>
          </div>


          <div className="role-buttons">
            <button
              className="role-btn customer-btn"
              onClick={() => navigate("/Signup_Consumer")}
            >
              <span className="btn-icon">👤</span>
              <span>I'm a Customer</span>
              <span className="btn-arrow">→</span>
            </button>

            <button
              className="role-btn center-btn"
              onClick={() => navigate("/Signup_Center")}
            >
              <span className="btn-icon">🏪</span>
              <span>I'm a Tiffin Center</span>
              <span className="btn-arrow">→</span>
            </button>
          </div>

          <p className="bottom-note">
            Good food brings people together.
          </p>
        </div>
      </section>

      <footer className="footer">
        © 2026 Tiffin Wala. Made for food lovers.
      </footer>
    </div>
  );
}
