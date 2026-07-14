import { useState } from "react";
import "./Contact.css";
import ContactUs from "../assests/images/contactUs.png";

function Contact() {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!phone || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

    // Phone validation
    if (!/^\d{10}$/.test(phone)) {
      alert("Phone number must contain exactly 10 digits.");
      return;
    }

    // Email validation
    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Message validation
    if (message.trim().length < 10) {
      alert("Message should contain at least 10 characters.");
      return;
    }

    setSuccess("Thank you! Your message has been received.");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Contact Us</h2>

          <form onSubmit={handleSubmit}>
            <label className="form-group-label">Drop your contact details</label>
            
            {/* Unified Phone Input Wrapper */}
            <div className="input-field-wrapper">
              <div className="field-prefix phone-prefix">
                <span className="phone-icon">📞</span>
                <span className="phone-tag-text">Phone</span>
              </div>
              <input
                  className="custom-field"
                  type="tel"
                  placeholder="**********"
                  value={phone}
                  maxLength={10}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, ""); // Allow only digits

                    if (value.length <= 10) {
                      setPhone(value);
                      setSuccess("");
                    }
                  }}
                />
            </div>

            {/* Unified Email Input Wrapper */}
            <div className="input-field-wrapper">
              <div className="field-prefix email-prefix">
                <span className="mail-icon">&#9993;</span>
                <span className="email-tag-text">Email</span>
              </div>
              <input
                className="custom-field"
                type="email"
                placeholder="*********@******"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSuccess("");
                }}
              />
            </div>

            <label className="form-group-label message-label-spacing">Write us a message</label>
            <textarea
              className="custom-textarea"
              placeholder="Write a message here......"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setSuccess("");
              }}
            ></textarea>

            <button type="submit" className="submit-btn">
              Submit
            </button>

            {success && <p className="success-message">{success}</p>}
          </form>
        </div>

        <div className="contact-right">
          <img src={ContactUs} alt="Contact Layout Art" className="contact-image" />
        </div>
      </div>
    </section>
  );
}

export default Contact;