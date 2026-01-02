import React from "react";
import "../style/_landing.scss";

import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <main>
      <NavBar />

      <section className="mainOfSec">
        <div className="mainOfSale">
          <div className="sale">
            <h2>40%</h2>
            <p>business lunch</p>
          </div>

          <div className="titels">
            <h5>Sample Headline</h5>
            <h3>Where every ingredient tells a story</h3>
          </div>

          <div className="btn">
            <button>READ MORE</button>
          </div>
        </div>

        <div>
          <img
            src="/mixed-salad-fresh-vegetables-with-pieces-salmon.jpg"
            alt=""
          />
        </div>
      </section>

      <section className="mainOfMenu">
        <h1>View Our Menu</h1>
        <div className="view_our_menu">
          <div>
            <img src="/delicious-pizza-isolated-white.jpg" alt="" />
            <p>hot pizza</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div>
            <img src="/high-angle-shot-vegetable-salad-white-bowl.jpg" alt="" />
            <p>salads</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div>
            <img src="/desert.jpg" alt="" />
            <p>dessert</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div>
            <img src="/drinks.jpeg" alt="" />
            <p>drinks</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
        </div>
      </section>
      <section className="our_restaurant">
        <div>
          <img
            src="/studio-portrait-cook-man-with-fresh-vegetables-table.jpg"
            alt=""
          />
        </div>
        <div className="info">
          <p>our restaurant</p>
          <h1>A culinary adventure for all the senses</h1>
          <div className="btn">
            <button>READ MORE</button>
          </div>
        </div>
      </section>
      <section>
        <h1>Check Our Blog</h1>
        <div className="blog">
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
          <div className="img_blog">
            <h5>Post 6 Headline</h5>
            <h2>Post 6 Headline</h2>
            <p>Sample small text. Lorem ipsum dolor sit amet.</p>
            <div className="btn">
              <button>READ MORE</button>
            </div>
          </div>
        </div>
      </section>
      <section className="chart_to_us">
        <div>
          <img src="/subscribe.jpg" alt="" />
        </div>
        <div className="restaurant_div">
          <h5>our restaurant</h5>
          <h2>A new way to experience food</h2>
          <div className="btn">
            <button>READ MORE</button>
          </div>
        </div>
        <div className="contact_div">
          <h5>Sample Headline</h5>
          <h2>Our Contact</h2>
          <div className="btn">
            <button>READ MORE</button>
          </div>
        </div>
        <div className="chart_div">
          <h2>CHART TO US</h2>
          <h5>Our friendly team is here to help.</h5>
          <h5>hi@ourcompany.com</h5>
          <h2>OFFICE</h2>
          <h5>Come say hello at our office HQ.</h5>
          <h5>121 Rock Sreet, 21 Avenue</h5>
          <h5>New Yourk, NY 921o3-9ooo</h5>
          <h2>PHONE</h2>
          <h5>Mon-Fri from 8am to 5am</h5>
          <h5>*1(555) ooo-ooo</h5>
        </div>
      </section>
      <Footer />
    </main>
  );
}
