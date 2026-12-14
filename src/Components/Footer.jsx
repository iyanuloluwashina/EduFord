import "./css/Footer.css";
import "./CSS/footerMedia.css";
import { IoMail, IoCall, IoLocation } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="footer_body">
      <div className="footer_containers">
        <section className="footer_about">
          <h2 className="footer_logo">
            Edu<span className="footer_logo_red">Ford</span>
          </h2>
          <p className="footer_about_text">
            Education is the foundation of a brighter future. Explore
            opportunities, learn new skills, and achieve your goals with
            EduFord.
          </p>
        </section>
        <section className="footer_links">
          <h3 className="footer_heading">Quick Links</h3>
          <div className="footer_red_line"></div>
          <ul className="footer_list">
            <li className="footer_list_text">Home</li>
            <li className="footer_list_text">About Us</li>
            <li className="footer_list_text">Our Courses</li>
            <li className="footer_list_text">Contact Us</li>
          </ul>
        </section>
        <section className="footer_links">
          <h3 className="footer_heading">Explore</h3>
          <div className="footer_red_line"></div>
          <ul className="footer_list">
            <li className="footer_list_text">Our Campus</li>
            <li className="footer_list_text">Our Facilities</li>
            <li className="footer_list_text">Testimonials</li>
          </ul>
        </section>
        <section className="footer_contact">
          <h3 className="footer_heading">Contact Information</h3>
          <div className="footer_red_line"></div>
          <ul className="footer_list footer_contact_list">
            <li className="footer_contact_row">
              <IoMail className="footer_icon" />
              <p className="footer_list_text">info@eduford.com</p>
            </li>
            <li className="footer_contact_row">
              <IoCall className="footer_icon" />
              <p className="footer_list_text">+92 300 1234567</p>
            </li>
            <li className="footer_contact_row">
              <IoLocation className="footer_icon" />
              <p className="footer_list_text">Karachi, Pakistan</p>
            </li>
          </ul>
        </section>
      </div>
      <div className="footer_bottom">
        <p className="copyright_text">
          © 2026 EduFord University. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
