import React from "react";
import "../style/_team.scss";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { FaFacebookF } from "react-icons/fa6";
import { FaSquareXTwitter } from "react-icons/fa6";
import { RiInstagramFill } from "react-icons/ri";

export default function Team() {
  return (
    <main>
      <NavBar />

      <section className="mainOfTeam">
        <div className="infoOfTeam">
          <h1>Chef's team</h1>
          <h5>Our mission</h5>
          <p>
            Article evident arrived express highest men did boy. Mistress
            sensible entirely am so. Quick can manor smart money hopes worth
            too. Comfort produce husband boy her had hearing. Law others theirs
            passed but wishes. You day real less till dear read. Considered use
            dispatched melancholy sympathize discretion led. Oh feel if up to
            till like
          </p>
          <div className="teamButton">
            <button>READ MORE</button>
          </div>
        </div>
        <div>
          <img src="/studio-portrait-cook-man-with-fresh-vegetables-table.jpg" alt="" />
        </div>
      </section>
      <section className="team">
        <div className="our_team">
          <div>
            <img src="/front-view-smiley-man-cooking.jpg" alt="" />
          </div>
          <p>Jeffrey Brown</p>
          <p>Glavi amet ritnisl libero molestie ante ut fringilla purus eros</p>
          <p>quis glavrid from dolor amet iquam lorem bibendum</p>
          <div className="icon">
            <FaFacebookF />
            <FaSquareXTwitter />
            <RiInstagramFill />
          </div>
        </div>
        <div className="our_team">
          <div>
            <img src="/happy-young-cook-uniform-holding-salad.jpg" alt="" />
          </div>
          <p>Alex Richmond</p>
          <p>Glavi amet ritnisl libero molestie ante ut fringilla purus eros</p>
          <p>quis glavrid from dolor amet iquam lorem bibendum</p>
          <div className="icon">
            <FaFacebookF />
            <FaSquareXTwitter />
            <RiInstagramFill />
          </div>
        </div>
        <div className="our_team">
          <div>
            <img src="/male-cook-standing-kitchen-presenting-delicious-dish.jpg" alt="" />
          </div>
          <p>Alex Greenfield</p>
          <p>Glavi amet ritnisl libero molestie ante ut fringilla purus eros</p>
          <p>quis glavrid from dolor amet iquam lorem bibendum</p>
          <div className="icon">
            <FaFacebookF />
            <FaSquareXTwitter />
            <RiInstagramFill />
          </div>
        </div>
        <div className="our_team">
          <div>
            <img src="/young-bearded-man-his-work-place-cooking-vegetables.jpg" alt="" />
          </div>
          <p>Stive Larson</p>
          <p>Glavi amet ritnisl libero molestie ante ut fringilla purus eros</p>
          <p>quis glavrid from dolor amet iquam lorem bibendum</p>
          <div className="icon">
            <FaFacebookF />
            <FaSquareXTwitter />
            <RiInstagramFill />
          </div>
        </div>
      </section>
      <section>
        <Footer />
      </section>
    </main>
  );
}
