import React from "react";
import "../App.css";
import { Link } from "react-router-dom";
export default class Etudiantmenue extends React.Component {
  render() {
    return (
      <div className="main_space">
        <div className="nav-bar">
          <ul>
            <span id="option" className="active">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                id="category"
              >
                <circle
                  cx="10"
                  cy="14"
                  r="7"
                  fill="#f5f5dc"
                  class="colorf4a261 svgShape"
                ></circle>
                <path
                  fill="#414e4f"
                  d="M4.18 28.7h9.9a1 1 0 0 0 1-1v-9.9a1 1 0 0 0-1-1h-9.9a1 1 0 0 0-1 1v9.9a1 1 0 0 0 1 1zm1-9.9h7.9v7.9h-7.9zm18.64-1.07a1.87 1.87 0 0 0-1.64-.94 1.89 1.89 0 0 0-1.64.94l-4.73 8.11a1.9 1.9 0 0 0 1.64 2.86h9.47a1.91 1.91 0 0 0 1.64-2.86zm-6.2 9 4.56-7.82 4.56 7.82zM15.88 3.3a6 6 0 1 0 5.95 6 6 6 0 0 0-5.95-6zm0 9.9a3.95 3.95 0 1 1 3.95-3.95 4 4 0 0 1-3.95 3.95z"
                  class="color264653 svgShape"
                ></path>
              </svg>
            </span>
            <div className="optionlist">
              <Link to="/profile">
                <li id="option">Profile</li>
              </Link>
              <Link to="/profileedit">
                <li id="option">Profile Edit</li>
              </Link>
              <Link to="/myproject">
                <li id="option">My project </li>
              </Link>
              <Link to="/projectprogress">
                <li id="option">Project progress</li>
              </Link>
              <Link to="/contact">
                <li id="option">Send Project</li>
              </Link>
            </div>
          </ul>
        </div>
      </div>
    );
  }
}
