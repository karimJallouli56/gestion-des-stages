import "../App.css";
import React from "react";
import Etudiantmenue from "../component/etudiantmenu";
import Table from "../component/tableprofile"

class Etudiantprofile extends React.Component {
  render() {
    return (
      <div>
        <Etudiantmenue/>
          <div className="information">
              <span className="main-space">
                <div className="table">
                  <h2>Profile</h2>
                  <Table/>
                </div>
              
              </span>
          </div>
      </div>
        
    );
  }
}

export default Etudiantprofile;
