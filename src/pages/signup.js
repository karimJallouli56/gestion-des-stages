import React from "react";
import "../App.css";
import { Link } from "react-router-dom";

class Signup extends React.Component {
  handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetch("http://localhost/api/signin.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        alert(data);
      });
  };

  render() {
    return (
      <div>
        <br />
        <br />
        <br />
        <br />

        <div className="login-container">
          <div className="login-content">
            <form className="login-form" onSubmit={this.handleSubmit}>
              <h2>Signup</h2>
              <div className="form-group-login">
                <label htmlFor="first_name">First Name:</label>
                <input
                  className="search-input"
                  type="text"
                  id="fullname"
                  name="first_name"
                  placeholder="First Name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  className="search-input"
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="form-group">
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
                <strong>Signup</strong>
              </button>
            </form>
            <br />
            <br />
            <p>
              <strong>Already have an account ? </strong>
              <Link to="/login" className="src">
                Login
              </Link>
            </p>
          </div>
        </div>
        <br />
        <br />
        <br />
        <br />
      </div>
    );
  }
}
export default Signup;
