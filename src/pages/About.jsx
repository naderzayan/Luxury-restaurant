import React from "react";
import "../style/_about.scss";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <main>
      <NavBar />

      <section className="mainOfAbout">
        <div className="about_info">
          <h3>About us</h3>
          <h2>OUR MISSION</h2>
          <p>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too. Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes. You day real less till dear read. Considered use
            dispatched melancholy sympathize discretion led. Oh feel if up to
            till like.
          </p>
          <div className="about_btn">
            <button>READ MORE</button>
          </div>
        </div>
        <div>
          <img
            src="/studio-portrait-cook-man-with-fresh-vegetables-table.jpg"
            alt=""
          />
        </div>
      </section>
      <section className="mainOfIntimate">
        <div className="intimate">
          <h1>
            We make a small, intimate, and inviting space for an unforgettable
            meal
          </h1>
          <p>
            Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes. You day real less till dear read. Considered use
            dispatched melancholy sympathize discretion led. Oh feel if up to
            till like.
          </p>
          <div className="intimate_button">
            <button>READ MORE</button>
          </div>
        </div>
      </section>
      <section className="mainOfOurMission">
        <div className="imgOfMission">
          <img src="/09.jpeg" alt="" />
        </div>
        <div className="infoOfMission">
          <h3>Our mission</h3>
          <h1>We’re not just a restaurant. We’re a cultural experience</h1>
          <p>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too. Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes.
          </p>
          <div className="missionButton">
            <button>READ MORE</button>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
