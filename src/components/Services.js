import "./Services.css";

import service1 from "../assests/images/service1.png";
import service2 from "../assests/images/service2.png";
import service3 from "../assests/images/service3.png";
import service4 from "../assests/images/service4.png";


function Services() {
    return (
        <section className="services">

            <h2>Our Services</h2>

            <div className="services-grid">

                {/* Card 1 */}
                <div className="service-card">

                    <img src={service1} alt="Brand Strategy" />

                    <div className="service-content">
                        <h3>BRAND STRATEGY</h3>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>

                        <button
                            className="more-info"
                            onClick={() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }}
                        >
                            MORE INFORMATION <span className="arrow">→</span>
                        </button>
                    </div>

                </div>


                {/* Card 2 */}
                <div className="service-card">

                    <img src={service2} alt="Brand Design" />

                    <div className="service-content">
                        <h3>BRAND DESIGN</h3>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>

                        <button
                            className="more-info"
                            onClick={() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }}
                        >
                            MORE INFORMATION <span className="arrow">→</span>
                        </button>
                    </div>

                </div>


                {/* Card 3 */}
                <div className="service-card">

                    <img src={service3} alt="Marketing" />

                    <div className="service-content">
                        <h3>MARKETING</h3>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>

                        <button
                            className="more-info"
                            onClick={() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }}
                        >
                            MORE INFORMATION <span className="arrow">→</span>
                        </button>
                    </div>

                </div>


                {/* Card 4 */}
                <div className="service-card">

                    <img src={service4} alt="Consulting" />

                    <div className="service-content">
                        <h3>CONSULTING</h3>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>

                        <button
                            className="more-info"
                            onClick={() => {
                                window.scrollTo({
                                    top: 0,
                                    behavior: "smooth",
                                });
                            }}
                        >
                            MORE INFORMATION <span className="arrow">→</span>
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Services;