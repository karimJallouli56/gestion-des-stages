import React from "react";
import "../App.css";

class Loginadmin extends React.Component {
  render() {
    return (
      <div className="login-container">
        <div className="login-content">
        <form className="login-form" action="login.php" method="post">
    <h2>Login</h2>
    <div className="form-group-login">
        <label for="username">Username:</label>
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
        <label for="password">Password:</label>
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
        </div>
      </div>
    );
  }
}
export default Loginadmin;
