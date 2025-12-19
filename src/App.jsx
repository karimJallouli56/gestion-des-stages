import "./App.css";
import React from "react";
import Navbar from "./component/Navbar";
import Footbar from "./component/Footbar";
import Signup from "./pages/signup.js";
import { BrowserRouter , Routes , Route, Link } from "react-router-dom";
import Login from './pages/login.js'
import Etudiantspace from "./pages/myproject.js";
import Contact from "./pages/contact.js";
import Adminspace from "./pages/admin_space.js"
import Adminspace1 from "./pages/admin_space copy.js"
import Adminspace2 from "./pages/projectmanagement.js"
import Etudiantspace2 from "./pages/projectprogress.js"
import Etudiantspace1 from "./pages/etudiant_profileedit.js"
import Etudiantprofile from "./pages/etudiant_profile.js";
import Addproject from "./pages/addproject.js"
import Loginadmin from './pages/loginadmin.js'


/*basename="/api"*/
class Etudiant extends React.Component {
  render() {
    return (
      <Link to="/login">
      <button
        id="myButton"
        className="etudiant-container">
        <img id="logo1" alt="logo" src="110png.png"></img>
        <h1>Etudiant</h1>
        <p>log in as a student</p>
      </button></Link>
    );
  }
}
class Admin extends React.Component {
  render() {
    return (
      <Link to="/loginadmin" ><button
        id="myButton"
        className="etudiant-container">
        <img id="logo2" alt="logo" src="112.png"></img>
        <h1>Encadrant</h1>
        <p>log in as an encadrant</p>
      </button></Link>
    );
  }
}
class Choise extends React.Component {
  render() {
    return (
      <div className="choise-container">
        <span>
          <Admin />
        </span>
        <span>
          <Etudiant />
        </span>
        <br/>
        <br/>
        <br/>
      </div>
    );
  }
}

class App extends React.Component {
  render() {
    return (
      <div className="app">
        <Navbar/>
        <BrowserRouter  basename="/api"
        >
        <Routes>
          <Route path="/" element={<Choise/>}/>
          <Route path="/loginadmin" element={<Loginadmin/>}/>
          <Route path="/admin" element={<Adminspace/>}/>
          <Route path="/addproject" element={<Addproject/>}/>
          <Route path="/StudentsManagement" element={<Adminspace1/>}/>
          <Route path="/ProjectsManagement" element={<Adminspace2/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>
          <Route path="/myproject" element={<Etudiantspace/>}/>
          <Route path="/profile" element={<Etudiantprofile/>}/>
          <Route path="/profileedit" element={<Etudiantspace1/>}/>
          <Route path="/projectprogress" element={<Etudiantspace2/>}/>
          <Route path="/login" element={<Etudiant/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
        </BrowserRouter>
        <Footbar/>

      </div>
    );
  }
}
export default App;

