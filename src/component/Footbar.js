import React from "react";
import "../App.css";
class Footbar extends React.Component {
  render() {
    return (
      <div className="footer">
        <div className="footer-container">
          <div className="footer-section about">
            <h2>About us</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              nec odio. Praesent libero. Sed cursus ante dapibus diam.
            </p>
          </div>
          <div className="footer-section links">
            <h2>Fast links</h2>
            <ul>
              <li>
                <a href="/api">Home</a>
              </li>
            </ul>
          </div>
          <div className="footer-section social">
            <h2>Follow us</h2>
            <div className="social-links">
              <a href="#tgt">
                <img src="facebook.png" alt="Facebook"></img>
              </a>

              <a href="#ree">
                <img src="twitter.png" alt="Twitter"></img>
              </a>

              <a href="#qsdht">
                <img src="instagram.png" alt="Instagram"></img>
              </a>
              <a href="#qsdht">
                <img src="linkedin.png" alt="a hrefedIn"></img>
              </a>
            </div>
          </div>
          <div className="footer-section social">
            <h2>Contact</h2>
            <p>Email: example@example.com</p>
            <p>Téléphone: +123 456 7890</p>
            <p>Adresse: 123 Rue de Exemple, Ville, Pays</p>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2024 Getion des Stages | Conçu par Jallouli Karim
        </div>
      </div>
    );
  }
}
export default Footbar;
