import "../App.css";
import React from "react";
import Adminmenu from "../component/adminmenu";
import TableStudentMana from "../component/tablestudentMana"


class Adminspace1 extends React.Component {
  render() {
    return (
      <div>
        <Adminmenu/>
        <div className="table-student">
          <div className="information">
              <span className="main-space">
                <div className="table">
                  <h2>Student Management</h2>
                  {/*<table>
                  <thead>
                    <tr>
                      <th>Id_Student</th>
                      <th>First_Name</th>
                      <th>Last_Name</th>
                      <th>Date_of_Birth</th>
                      <th>Email</th>
                      <th>Phone_Number</th>
                      <th>Educational_Level</th>
                      <th>Institute</th>
                      <th>Department</th>
                    </tr>
                  </thead>
                  <tbody>
                      <tr className="tr2">
                        <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>Project Progressttvt</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                      </tr>
                      <tr className="tr1">
                      <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                      </tr>
                      <tr className="tr2">
                      <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                      </tr>
                      <tr className="tr1">
                      <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>Project Progressttvt</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>
                      </tr><tr className="tr2">
                      <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>Project Progressttvt</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>ProjectProgressttvt</td>
                        <td>tfcuevtvttt</td>

                      </tr>
                      <tr className="tr1">
                      <td>karimirvit</td>
                        <td>jalloulijallouli</td>
                        <td>tfcuetvtbtvtrvr</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>jallouli.karim@gmail.tn.com.instutut</td>
                        <td>tfcuevtvttt</td>
                        <td>tfcuetvtvtvtvttvtv</td>
                        <td>jallouli.karim@gmail</td>
                        <td>tfcuevtvttt</td>
                      </tr>

                  </tbody><br/>
                  </table>*/}
                  <TableStudentMana/>
                  <br/><br/><br/>
                </div>
              
              </span>
              </div>
          </div>
      </div>
        
    );
  }
}

export default Adminspace1;
