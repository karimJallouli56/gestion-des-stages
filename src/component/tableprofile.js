/*import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Table() {
  const [datas, setDatas] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost/api/profilehome.php")
      .then((response) => {
        setDatas(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  return (
    <div className="App">
      <table className="table-profile">
        
          {datas.map((val, key) => (
            <div>
              <tr key={key}>
                <td>First Name</td>
                <td className='td2'>{val.first_name}</td>
              </tr>
              <tr key={key}>
                <td>Last Name</td>
                <td className='td2'>{val.last_name}</td>
              </tr>
              <tr key={key}>
                <td>Student ID</td>
                <td className='td2'>{val.id_student}</td>
              </tr>
              <tr key={key}>
                <td>Date of Birth</td>
                <td className='td2'>{val.dob}</td>
              </tr>
              <tr key={key}>
                <td>Email</td>
                <td className='td2'>{val.email}</td>
              </tr>
              <tr key={key}>
                <td>Phone Number</td>
                <td className='td2'>{val.phone}</td>
              </tr>
              <tr key={key}>
                <td>Educational Level</td>
                <td className='td2'>{val.level_project}</td>
              </tr>
              <tr key={key}>
                <td>Institute</td>
                <td className='td2'>{val.institute}</td>
              </tr>
              <tr key={key}>
                <td>Department</td>
                <td className='td2'>{val.department}</td>
              </tr>
              <tr key={key}>
                <td>Id Project</td>
                <td className='td2'>{val.id_project}</td>
              </tr>
              <tr key={key}>
                <td>Projec tName</td>
                <td className='td2'>{val.project_name}</td>
              </tr>
            </div>
          ))}
      </table>
    </div>
  );
}

export default Table;*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Table() {
  const [datas, setDatas] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost/api/profilehome.php")
      .then((response) => {
        setDatas(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  const renderRow = (label, value) => {
    return (
      <tr>
        <td>{label}</td>
        <td className="td2">{value ? value : "N/A"}</td>
      </tr>
    );
  };

  return (
    <div className="App">
      <table className="table-profile">
        <tbody>
          {datas.map((val, key) => (
            <React.Fragment key={key}>
              {renderRow("First Name", val.first_name)}
              {renderRow("Last Name", val.last_name)}
              {renderRow("Student ID", val.id_student)}
              {renderRow("Date of Birth", val.dob)}
              {renderRow("Email", val.email)}
              {renderRow("Phone Number", val.phone)}
              {renderRow("Educational Level", val.level_project)}
              {renderRow("Institute", val.institute)}
              {renderRow("Department", val.department)}
              {renderRow("Id Project", val.id_project)}
              {renderRow("Project Name", val.project_name)}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
