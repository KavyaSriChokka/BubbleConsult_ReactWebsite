import "./Hero.css";
import hero from "../assests/images/rect.png";
import bubble from "../assests/images/bubble.png";

function Hero() {
    // Function to handle smooth scrolling directly to the contact section ID
    const scrollToContact = () => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="hero">

            <div className="hero-container">

                <div className="hero-left">
                    <img src={hero} alt="Hero" className="hero-image" />
                </div>

                <div className="hero-right">

                    <div className="hero-logo">
                        <img src={bubble} alt="Bubble" className="small-logo" />
                    </div>

                    <h1>
                        Take Your Business To The
                        <br />
                        Next Level
                    </h1>

                    <div className="hero-buttons">
                        <button className="quote-btn">Get Quote</button>
                        
                        {/* Interactive button element using the scroll function */}
                        <button className="contact-btn" onClick={scrollToContact}>
                            Contact Us
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;