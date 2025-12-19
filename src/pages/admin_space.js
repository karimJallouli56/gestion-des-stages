import "../App.css";
import React from "react";
import Adminmenu from "../component/adminmenu";
import TableAdminHome from "../component/tableadminhome"


class Adminspace extends React.Component {
  render() {
    return (
      <div>
        <Adminmenu/>
          <div className="information">
              <span className="main-space">
                <div className="table">
                  <h2>Home Admin</h2>
                  {/*<table>
                  <thead>
                    <tr>
                      <th>Id_Student</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Id_project</th>
                      <th>Project Name</th>
                      <th>Project Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                      <tr className="tr2">
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>Project Progress</td>
                        <td>tfcue</td>
                      </tr>
                      <tr className="tr1">
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                      </tr>
                      <tr className="tr2">
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>Project Progress</td>
                        <td>tfcue</td>
                      </tr>
                      <tr className="tr1">
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                      </tr><tr className="tr2">
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>tfcue</td>
                        <td>Project Progress</td>

                      </tr>
                      <tr className="tr1">
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>
                        <td>Project Progress</td>

                      </tr>

                  </tbody>
                  </table>*/}
                  <TableAdminHome/>
                  <br/><br/><br/>
                </div>
              
              </span>
          </div>
      </div>
        
    );
  }
}

export default Adminspace;
