import "./About.css";
import bubble from "../assests/images/bubblegroup.png";

function About() {
    return (
        <section className="about">

            <div className="about-container">

                <div className="about-left">

                    <h2>Welcome To The Creative Bubble.</h2>

                    <p>
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor
                        incididunt.
                    </p>

                    <p className="about-text">
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod tempor
                        incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                    </p>

                    <button
                        className="about-btn"
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                            });
                        }}
                    >
                        Know about us
                    </button>

                </div>

                <div className="about-right">

                    <img
                        src={bubble}
                        alt="Bubble"
                        className="about-image"
                    />

                </div>

            </div>

        </section>
    );
}

export default About;