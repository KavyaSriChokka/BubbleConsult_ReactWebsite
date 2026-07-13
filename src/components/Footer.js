import { useState } from "react";
import "./Footer.css";

import fb from "../assests/images/faceBookLogo.png";
import insta from "../assests/images/instaLogo.png";
import twitter from "../assests/images/twitterLogo.png";
import linkedin from "../assests/images/linkedInLogo.png";

function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Validate email while typing
  const validateEmail = (value) => {
    setEmail(value);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === "") {
      setMessage("");
      setMessageType("");
      return;
    }

    if (!emailRegex.test(value)) {
      setMessage("Invalid email address");
      setMessageType("error");
    } else {
      setMessage("");
      setMessageType("");
    }
  };

  // Subscribe button
  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setMessage("Invalid email address");
      setMessageType("error");
      return;
    }

    setMessage("Thanks for subscribing!");
    setMessageType("success");
    setEmail("");
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-newsletter">
          <h2>Logo</h2>

          <p>
            Join our newsletter to stay up to date on features and releases.
          </p>

          <div className="subscribe">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => validateEmail(e.target.value)}
            />

            <button onClick={handleSubscribe}>Subscribe</button>
          </div>

          {message && (
            <p className={`subscribe-message ${messageType}`}>
              {message}
            </p>
          )}

          <small>
            By subscribing you agree to with our Privacy Policy and provide
            consent to receive updates from our company.
          </small>
        </div>

        <div className="footer-links">
          <div>
            <h4>Column One</h4>

            <a href="/">Link One</a>
            <a href="/">Link Two</a>
            <a href="/">Link Three</a>
            <a href="/">Link Four</a>
          </div>

          <div>
            <h4>Column Two</h4>

            <a href="/">Link One</a>
            <a href="/">Link Two</a>
            <a href="/">Link Three</a>
            <a href="/">Link Four</a>
          </div>

          <div>
            <h4>Follow Us</h4>

            <div className="social-item">
              <img src={fb} alt="Facebook" />
              <a href="/">Facebook</a>
            </div>

            <div className="social-item">
              <img src={insta} alt="Instagram" />
              <a href="/">Instagram</a>
            </div>

            <div className="social-item">
              <img src={twitter} alt="Twitter" />
              <a href="/">Twitter</a>
            </div>

            <div className="social-item">
              <img src={linkedin} alt="LinkedIn" />
              <a href="/">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>©2026. All rights reserved.</p>

        <div className="bottom-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Cookies Settings</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;