import "./Brands.css";

import creative from "../assests/images/creative.png";
import inmotion from "../assests/images/inmotion.png";
import invision from "../assests/images/invision.png";
import abstract from "../assests/images/abstract.jpg";
import superfood from "../assests/images/superfood.jpg";

function Brands() {
    return (
        <section className="brands">

            <div className="brands-title">
                <h3>BRANDS WE'VE WORKED WITH</h3>
            </div>

            <div className="brands-logos">

                <img src={superfood} alt="Superfood" />

                <img src={creative} alt="Creative Studio" />
                
                <img src={inmotion} alt="In Motion" />

                <img src={inmotion} alt="In Motion" />

                <img src={abstract} alt="Abstract" />

                <img src={invision} alt="Invision" />

            </div>

        </section>
    );
}

export default Brands;