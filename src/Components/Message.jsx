import React from "react";
import "./CSS/Message.css";
import { HiOutlineMail } from "react-icons/hi";
import { GiRotaryPhone } from "react-icons/gi";
import { TbCurrentLocation } from "react-icons/tb";

const Message = () => {
  return (
    <section className="message">
      <div className="message_header">
        <article className="message_wrapper">
          <h1>Send Us a Message</h1>

          <article className="section">
            <h2>Your name</h2>
            <input type="text" placeholder="Enter your name" />

            <h2>Your Email</h2>
            <input type="email" placeholder="Enter your email" />

            <h2>Subject</h2>
            <input type="text" placeholder="Enter your subject" />

            <h2>Your message</h2>
            <textarea name="text" placeholder="hhhhhh"></textarea>
            <div className="btn">
              <button>Send message</button>
            </div>
          </article>
        </article>

        <article className="message_wrapper2">
          <h1>Get in touch</h1>
          <p>
            We are here to help you with your educational journey. Contact us
            for information about our programs and admissions.
          </p>

          <article className="section_2">
            <article className="contact_list">
              <div className="contact_icons">
                <div className="icon">
                  <HiOutlineMail />
                </div>
              </div>
              <div className="icon_text">
                <h2>Email</h2>
                <p>info@eduford.com</p>
              </div>
            </article>
            <article className="contact_list">
              <div className="contact_icons">
                <div className="icon">
                  <GiRotaryPhone />
                </div>
              </div>
              <div className="icon_text">
                <h2>Phone</h2>
                <p>+92 300 1234567</p>
              </div>
            </article>
            <article className="contact_list">
              <div className="contact_icons">
                <div className="icon">
                  <TbCurrentLocation />
                </div>
              </div>
              <div className="icon_text">
                <h2>Address</h2>
                <p>Karachi, Pakistan</p>
              </div>
            </article>
          </article>
        </article>
      </div>
    </section>
  );
};

export default Message;
