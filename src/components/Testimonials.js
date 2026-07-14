import React, { useState, useEffect } from "react";
import "./Testimonials.css";
import thumbsup from "../assests/images/testimony.png";

const testimonialData = [
        {
            text: "We achieved incredible business growth after working with Bubble Consult. Their consulting services exceeded our expectations.",
            author: "David Wilson"
        },
        {
            text: "The strategic insights provided by their team completely transformed our workflow. Highly recommended for digital growth!",
            author: "Sarah Jenkins"
        },
        {
            text: "Professional, responsive, and incredibly knowledgeable. They helped us scale our branding seamlessly across multiple platforms.",
            author: "Michael Chang"
        },
        {
            text: "An absolute game-changer for our marketing campaigns. Our conversion rates increased by over forty percent within three months.",
            author: "Emma Rodriguez"
        }
    ];

function Testimonials() {
    // Array holding four separate testimonial records
    

    // State management tracking the active slider item
    const [currentIndex, setCurrentIndex] = useState(0);
    const [animate, setAnimate] = useState(true);
        // Auto-scroll every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setAnimate(false);

            setTimeout(() => {
                setCurrentIndex((prevIndex) =>
                    prevIndex === testimonialData.length - 1 ? 0 : prevIndex + 1
                );
                setAnimate(true);
            }, 500); // Animation duration

        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === 0 ? testimonialData.length - 1 : prevIndex - 1
        );
    };

    const handleNext = () => {
        setCurrentIndex((prevIndex) => 
            prevIndex === testimonialData.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <section className="testimonials">
            <h2 className="section-title">Testimonials</h2>

            <div className="testimonial-container">
                <div className="testimonial-left">
                    <img
                        src={thumbsup}
                        alt="Thumbs Up"
                        className="thumb-image"
                    />
                </div>

                <div className="testimonial-right">
                    <div className="slider-wrapper">
                        {/* Interactive Left Nav Arrow */}
                        <button className="arrow-btn left-arrow" onClick={handlePrev}>
                            &#10094;
                        </button>

                        <div className={`testimonial-card ${animate ? "slide-in" : "slide-out"}`}>
                            <p>{testimonialData[currentIndex].text}</p>
                            <h4>- {testimonialData[currentIndex].author}</h4>
                        </div>

                        {/* Interactive Right Nav Arrow */}
                        <button className="arrow-btn right-arrow" onClick={handleNext}>
                            &#10095;
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Testimonials;