import "../App.css";
import React from "react";
import Adminmenu from "../component/adminmenu";
import SelectProject from "../component/selectproject";

class Adminspace2 extends React.Component {
  render() {
    return (
      <div>
        <Adminmenu/>
          <div className="information">
              <span className="main-space">
                <h2>Project Management</h2><br/>
                <div><h3>Choise Project</h3>
                <SelectProject/>
                {/*<select className="button">
                <option value="volvo"selected>rebtbt</option>
                <option value="volvo">Volvo</option>
                <option value="volvo">Volvo</option>
                </select><br/><br/>
                <h3> Project Details</h3><br/>
                <div className="project">
                    <div className="project-info" ><h4>Id_project :</h4>
                    <p>5465545</p></div>
                    <div className="project-info"><h4>project Name :</h4>
                    <p>5465545</p></div>
                    <div className="project-info"><h4>Project Duration :</h4>
                    <p>1 mois</p></div>
                    <div className="project-info"><h4>Project Description :</h4>
                    <p>evcirvbrvgruovburrvyrbvnrvurevbgrvhrvbgrgyvbrevbrebnvinr</p></div>
                    <div className="project-info"><h4>Project Tasks :</h4>
                    <p><form className="task-form"itemType="checkbox">
                      <input type="checkbox" value="rfrtrfrf"/><label>1233</label>
                      <input type="checkbox" value="rfrtrfrf" name="hcbricj"/><label>gfèço'fhç'</label>
                      </form></p>
                </div>
                  


                  
                </div>*/}


              </div>
              </span>
          </div>
      </div>
        
    );
  }
}

export default Adminspace2;
