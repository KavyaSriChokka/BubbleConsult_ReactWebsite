import React, { useState } from "react";
import "./Navbar.css";
import bubble from "../assests/images/bubble.png";
import dropdown from "../assests/images/dropdown_arrow.png";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // Function to scroll to Contact section
    const scrollToContact = () => {
        const contactSection = document.getElementById("contact");

        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }

        // Close mobile menu after clicking
        setIsOpen(false);
    };

    return (
        <nav className="navbar">
            {/* Logo */}
            <div className="company-logo">
                <img src={bubble} alt="Bubble Logo" className="logo-image" />
            </div>

            {/* Hamburger */}
            <div className="hamburger" onClick={toggleMenu}>
                {isOpen ? <FiX size={32} /> : <FiMenu size={32} />}
            </div>

            {/* Navigation Links */}
            <ul className={`nav-links ${isOpen ? "open" : ""}`}>
                <li>PROJECTS</li>
                <li>SERVICES</li>
                <li>ABOUT US</li>
                <li>BLOG</li>

                <li>
                    PAGES
                    <img
                        src={dropdown}
                        alt="Dropdown Arrow"
                        className="dropdown-icon"
                    />
                </li>

                {/* Mobile Button */}
                <li className="mobile-btn-container">
                    <button onClick={scrollToContact}>
                        GET IN TOUCH
                    </button>
                </li>
            </ul>

            {/* Desktop Button */}
            <button
                className="contact-btn desktop-contact-btn"
                onClick={scrollToContact}
            >
                GET IN TOUCH
            </button>
        </nav>
    );
}

export default Navbar;