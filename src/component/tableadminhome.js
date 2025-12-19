import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function TableAdminHome() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost/api/adminhome.php")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  return (
    <div className="App">
      <table>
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
          {data.map((val, ind) => {
            const rowClass = ind % 2 === 0 ? "tr2" : "tr1";
            return (
              <tr key={val.id} className={rowClass}>
                <td>{val.id_student}</td>
                <td>{val.first_name}</td>
                <td>{val.last_name}</td>
                <td>{val.id_project}</td>
                <td>{val.project_name}</td>
                <td>{val.Project_progress} %</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TableAdminHome;
