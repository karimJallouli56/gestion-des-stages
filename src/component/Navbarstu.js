import React from "react";

import "../App.css";

class Navbarstu extends React.Component {
  render() {
    return (
      <div className="navbar-container">
        <div id="navbar">
          <a href="/" id="logo">
            Getion des Stages
          </a>
          <div id="navbar-right">
            <a className="active" id="a" href="/api">
              Log out
            </a>
            <a href="/api/contact" id="a">
              Send Project
            </a>
            <a href="/api/about" id="a">
              About
            </a>
          </div>
        </div>
      </div>
    );
  }
}
window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    document.getElementById("navbar").style.padding = "7px 5px";
    document.getElementById("logo").style.fontSize = "30px";
  } else {
    document.getElementById("navbar").style.padding = "35px 15px";
    document.getElementById("logo").style.fontSize = "35px";
  }
}
export default Navbarstu;
