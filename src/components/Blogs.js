import "./Blogs.css";

import blog1 from "../assests/images/blogImage1.png";
import blog2 from "../assests/images/blogImage2.png";
import blog3 from "../assests/images/blogImage3.png";

function Blogs() {
  return (
    <section className="blogs">
      <h2>Blogs & Articles</h2>

      <div className="blogs-container">
        <div className="blog-card">
          <img src={blog1} alt="Blog 1" />

          <div className="blog-content">
            <h3>Travel Adventures</h3>

            <p>
              Discover amazing destinations, travel tips, and unforgettable
              experiences from around the world.
            </p>

            <button
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Read More
            </button>
          </div>
        </div>

        <div className="blog-card">
          <img src={blog2} alt="Blog 2" />

          <div className="blog-content">
            <h3>Business Growth</h3>

            <p>
              Learn effective strategies and insights to help your business
              grow and reach new heights.
            </p>

            <button
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Read More
            </button>
          </div>
        </div>

        <div className="blog-card">
          <img src={blog3} alt="Blog 3" />

          <div className="blog-content">
            <h3>Technology Trends</h3>

            <p>
              Stay updated with the latest innovations, tools, and trends
              shaping the future of technology.
            </p>

            <button
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Read More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Blogs;