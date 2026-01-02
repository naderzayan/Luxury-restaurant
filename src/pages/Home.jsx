import React from "react";
import "../style/_home.scss";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <NavBar />

      <section className="mainOfSection">
        <div className="sale">
          <h2>40%</h2>
          <p>business lunch</p>
        </div>

        <div className="supj">
          <h1 className="supj-text">new restaurant</h1>
          <h1 className="supj-text">Where every</h1>
          <h1 className="supj-text">ingredient tells a</h1>
          <h1 className="supj-text">story</h1>

          <div className="btn">
            <button>READ MORE</button>
          </div>
        </div>
      </section>
      <section className="foodSection">
        <div>
          <img src="/restaurant-reputation-management-1536x864.jpg" alt="" />
          <h4>Food Sourcing</h4>
        </div>
        <div>
          <img src="/drinks.jpeg" alt="" />
          <h4>Menu Development</h4>
        </div>
        <div>
          <img src="/pexels-photo-3850972.jpeg" alt="" />
          <h4>Restaurant</h4>
        </div>
      </section>
      <section className="Beef_with_ginger">
        <div>
          <h2>$27</h2>
          <h3>Beef with ginger</h3>
          <h5>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too. Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes. You day real less till dear read. Considered use
            dispatched melancholy sympathize discretion led. Oh feel if up to
            till like.
          </h5>
        </div>
        <div>
          <img
            src="/juicy-steak-medium-rare-beef-with-spices-grilled-vegetables.jpg"
            alt=""
          />
        </div>
      </section>
      <section className="Beef_with_ginger">
        <div>
          <img src="/restaurant-reputation-management-1536x864.jpg" alt="" />
        </div>
        <div>
          <h2>$4</h2>
          <h3>Croissant with topping</h3>
          <h5>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too.
          </h5>
        </div>
      </section>
      <section className="menuSection">
        <div>
          <img src="/pizza.jpg" alt="" />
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
      </section>
      <section className="Beef_with_ginger">
        <div>
          <h2>$14</h2>
          <h3>Salad with chicken</h3>
          <h5>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too. Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes. You day real less till dear read. Considered use
            dispatched melancholy sympathize discretion led. Oh feel if up to
            till like.
          </h5>
        </div>
        <div>
          <img
            src="/fresh-salad-with-turkey-eggs-vegetables.jpg"
            alt=""
          />
        </div>
      </section>
      <Footer />
    </main>
  );
}
