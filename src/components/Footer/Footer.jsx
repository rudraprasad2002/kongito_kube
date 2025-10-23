import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h3>About Us</h3>
          <p>
            A platform that fosters the long-term professional journey of individuals 
            and organizations through various tools.
          </p>
          <div className="social-links">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

        <div className="footer-col">
          <h3>Menu</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul>
            <li><a href="#">Resources</a></li>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Forum</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Help & Support</h3>
          <ul>
            <li><a href="#">FAQs</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Account Settings</a></li>
            <li><a href="#">Troubleshooting</a></li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <div className="footer-office">
          <h3>Office Location</h3>
          <p>Address: Lorem ipsum dolor sit amet</p>
        </div>

        <div className="newsletter">
          <h3>Newsletter</h3>
          <form>
            <input type="email" placeholder="Enter your email address" className="form-control"/>
            <button type="submit" className="btn">Subscribe</button>
          </form>
        </div>
      </div>

      <p className="footer-copy">© 2025 Example. All rights reserved.</p>
    </footer>
  );
};

export default Footer;