import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import withNavigation from "../component/withNavigation"; // Adjust the path as necessary

class Login extends React.Component {
  handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetch("http://localhost/api/loginstudent.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        if (data === "Login successful") {
          this.props.navigate("/profile");
        } else {
          alert(data);
        }
      });
  };

  render() {
    return (
      <div className="login-container">
        <div className="login-content">
          <form className="login-form" onSubmit={this.handleSubmit}>
            <h2>Login</h2>
            <div className="form-group-login">
              <label htmlFor="username">Username:</label>
              <input
                className="search-input"
                type="text"
                id="username"
                name="username"
                placeholder="Username"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password:</label>
              <input
                className="search-input"
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                required
              />
            </div>
            <button className="button" type="submit">
              <strong>Login</strong>
            </button>
          </form>
          <br />
          <br />
          <p>
            <strong>You don't have an account?</strong>{" "}
            <Link to="/signup" className="src">
              Signup
            </Link>
          </p>
        </div>
      </div>
    );
  }
}

export default withNavigation(Login);