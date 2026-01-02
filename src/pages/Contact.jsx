import React from "react";
import "../style/_contact.scss";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <main>
      <NavBar />

      <section className="info_contact">
        <h1>Contact Us</h1>
        <p>
          Article evident arrived express highest men did boy. Mistress sensible
          entirely am so.
        </p>
        <p>Quick can manor smart money hopes worth too.</p>
        <p>
          Comfort produce husband boy her had hearing. Law others theirs passed
          but wishes.
        </p>
      </section>
      <section className="leave_a_message">
        <div className="text">
          <input type="text" placeholder="Your Name" className="name"/>
        </div>
        <div className="text">
          <input type="email" placeholder="Your Email" name="" id="" className="email"/>
        </div>
        <div className="text">
          <input type="text" placeholder="Your Message" className="message"/>
        </div>
        <div className="text_submit_btn">
          <button type="submit">submit</button>
        </div>
      </section>
      <section>
        <Footer />
      </section>
    </main>
  );
}
