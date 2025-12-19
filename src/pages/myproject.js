/*import React, { useEffect, useState } from "react";
import "../App.css";
import Etudiantmenue from "../component/etudiantmenu";
import axios from "axios";

function Etudiantspace() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost/api/myproject.php")
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  return (
    <div className="App">
      <Etudiantmenue />
      <div className="information">
        <span className="main-space">
          <br />
          {data.map((project) => (
            <div key={project.id_project} className="project">
              <h3>Id Student: {project.id_student}</h3>
              <div className="project-info">
                <h4>Id_project :</h4>
                <p>{project.id_project}</p>
              </div>
              <div className="project-info">
                <h4>Project Name :</h4>
                <p>{project.project_name}</p>
              </div>
              <div className="project-info">
                <h4>Project Duration :</h4>
                <p>{project.Project_Duration}</p>
              </div>
              <div className="project-info">
                <h4>Project Description :</h4>
                <p>{project.Project_Description}</p>
              </div>
              <div className="project-info">
                <h4>Project Tasks :</h4>
                <div className="task-form">
                  {project.Project_Tasks.split("*").map((task, index) => (
                    <div key={index}>
                      
                      <input type="checkbox" value={task} />
                      <label>{task}</label>
                      
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </span>
      </div>
    </div>
  );
}

export default Etudiantspace;*/
/*import React, { useEffect, useState } from "react";
import "../App.css";
import Etudiantmenue from "../component/etudiantmenu";
import axios from "axios";

function Etudiantspace() {
  const [data, setData] = useState([]);
  const [checkedTasks, setCheckedTasks] = useState(() => {
    // Load the checked tasks from local storage when the component mounts
    const storedCheckedTasks = JSON.parse(localStorage.getItem("checkedTasks"));
    return storedCheckedTasks ? storedCheckedTasks : {};
  });

  useEffect(() => {
    axios.get("http://localhost/api/myproject.php")
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  useEffect(() => {
    // Save the checked tasks to local storage whenever it changes
    localStorage.setItem("checkedTasks", JSON.stringify(checkedTasks));
  }, [checkedTasks]);

  const handleTaskChange = (projectId, taskIndex) => {
    setCheckedTasks(prevState => {
      const newCheckedTasks = { ...prevState };
      if (!newCheckedTasks[projectId]) {
        newCheckedTasks[projectId] = [];
      }
      if (newCheckedTasks[projectId].includes(taskIndex)) {
        newCheckedTasks[projectId] = newCheckedTasks[projectId].filter(index => index !== taskIndex);
      } else {
        newCheckedTasks[projectId].push(taskIndex);
      }
      return newCheckedTasks;
    });
  };

  const calculateCheckedPercentage = (projectId, totalTasks) => {
    if (!checkedTasks[projectId] || totalTasks === 0) return 0;
    return (checkedTasks[projectId].length / totalTasks) * 100;
  };

  return (
    <div className="App">
      <Etudiantmenue />
      <div className="information">
        <span className="main-space">
          <br />
          {data.map((project) => (
            <div key={project.id_project} className="project">
              <h3>Id Student: {project.id_student}</h3>
              <div className="project-info">
                <h4>Id_project :</h4>
                <p>{project.id_project}</p>
              </div>
              <div className="project-info">
                <h4>Project Name :</h4>
                <p>{project.project_name}</p>
              </div>
              <div className="project-info">
                <h4>Project Duration :</h4>
                <p>{project.Project_Duration}</p>
              </div>
              <div className="project-info">
                <h4>Project Description :</h4>
                <p>{project.Project_Description}</p>
              </div>
              <div className="project-info">
                <h4>Project Tasks :</h4>
                <div className="task-form">
                  {project.Project_Tasks.split("*").map((task, index) => (
                    <div key={index}>
                      <input
                        type="checkbox"
                        value={task}
                        checked={checkedTasks[project.id_project] && checkedTasks[project.id_project].includes(index)}
                        onChange={() => handleTaskChange(project.id_project, index)}
                      />
                      <label>{task}</label>
                    </div>
                  ))}
                </div>
                <div className="project-info">
                  <h4>Tasks Completed:</h4>
                  <p>{calculateCheckedPercentage(project.id_project, project.Project_Tasks.split("*").length).toFixed(2)}%</p>
                </div>
              </div>
            </div>
          ))}
        </span>
      </div>
    </div>
  );
}

export default Etudiantspace;*/
import React, { useEffect, useState } from "react";
import "../App.css";
import Etudiantmenue from "../component/etudiantmenu";
import axios from "axios";

function Etudiantspace() {
  const [data, setData] = useState([]);
  const [checkedTasks, setCheckedTasks] = useState(() => {
    const storedCheckedTasks = JSON.parse(localStorage.getItem("checkedTasks"));
    return storedCheckedTasks ? storedCheckedTasks : {};
  });

  useEffect(() => {
    axios
      .get("http://localhost/api/myproject.php")
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the data!", error);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem("checkedTasks", JSON.stringify(checkedTasks));

    // Update the project progress in the database whenever checkedTasks changes
    data.forEach((project) => {
      const totalTasks = project.Project_Tasks.split("*").length;
      const progress = calculateCheckedPercentage(
        project.id_project,
        totalTasks
      );
      updateProjectProgress(project.id_student, progress);
    });
  });

  const handleTaskChange = (projectId, taskIndex) => {
    setCheckedTasks((prevState) => {
      const newCheckedTasks = { ...prevState };
      if (!newCheckedTasks[projectId]) {
        newCheckedTasks[projectId] = [];
      }
      if (newCheckedTasks[projectId].includes(taskIndex)) {
        newCheckedTasks[projectId] = newCheckedTasks[projectId].filter(
          (index) => index !== taskIndex
        );
      } else {
        newCheckedTasks[projectId].push(taskIndex);
      }
      return newCheckedTasks;
    });
  };

  const calculateCheckedPercentage = (projectId, totalTasks) => {
    if (!checkedTasks[projectId] || totalTasks === 0) return 0;
    return (checkedTasks[projectId].length / totalTasks) * 100;
  };

  const updateProjectProgress = (studentId, progress) => {
    axios
      .post("http://localhost/api/update_progress.php", {
        studentId,
        progress,
      })
      .then((response) => {
        console.log("Progress updated successfully:", response);
      })
      .catch((error) => {
        console.error("There was an error updating the progress:", error);
      });
  };

  return (
    <div className="App">
      <Etudiantmenue />
      <div className="information">
        <span className="main-space">
          <br />
          {data.map((project) => (
            <div key={project.id_project} className="project">
              <h3>Id Student: {project.id_student}</h3>
              <div className="project-info">
                <h4>Id_project :</h4>
                <p>{project.id_project}</p>
              </div>
              <div className="project-info">
                <h4>Project Name :</h4>
                <p>{project.project_name}</p>
              </div>
              <div className="project-info">
                <h4>Project Duration :</h4>
                <p>{project.Project_Duration}</p>
              </div>
              <div className="project-info">
                <h4>Project Description :</h4>
                <p>{project.Project_Description}</p>
              </div>
              <div className="project-info">
                <h4>Project Tasks :</h4>
                <div className="task-form">
                  {project.Project_Tasks.split("*").map((task, index) => (
                    <div key={index}>
                      <input
                        type="checkbox"
                        value={task}
                        checked={
                          checkedTasks[project.id_project] &&
                          checkedTasks[project.id_project].includes(index)
                        }
                        onChange={() =>
                          handleTaskChange(project.id_project, index)
                        }
                      />
                      <label>{task}</label>
                    </div>
                  ))}
                </div>
                {/*<div className="project-info">
                  <h4>Tasks Completed:</h4>
                  <p>{calculateCheckedPercentage(project.id_project, project.Project_Tasks.split("*").length).toFixed(2)}%</p>
                </div>*/}
              </div>
            </div>
          ))}
        </span>
      </div>
    </div>
  );
}

export default Etudiantspace;
