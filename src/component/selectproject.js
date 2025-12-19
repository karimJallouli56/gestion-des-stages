import '../App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

function SelectProject() {
    const [data, setData] = useState([]);
    const [selectedProject, setSelectedProject] = useState(null);

    useEffect(() => {
        // Fetch data from the PHP backend
        axios.get('http://localhost/api/fetch_projects.php')
            .then(response => {
                setData(response.data);
                setSelectedProject(response.data[0]);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
            });
    }, []);

    function handleSelectChange(event) {
        const selectedValue = event.target.value;
        const project = data.find(item => item.id_project === selectedValue);
        if (project) {
            setSelectedProject(project);
        }
    }

    if (!selectedProject) {
        return <div>Loading...</div>;
    }

    return (
        <div className="App">
            <select className="select-button" id='select-project' onChange={handleSelectChange}>
                {data.map((val) => (
                    <option key={val.id_project} value={val.id_project}>
                        {val.project_name}
                    </option>
                ))}
            </select>
            <h3>Project Details</h3>
            <br />
            <div className="project">
                <div className="project-info">
                    <h4>Id_project :</h4>
                    <p>{selectedProject.id_project}</p>
                </div>
                <div className="project-info">
                    <h4>Project Name :</h4>
                    <p>{selectedProject.project_name}</p>
                </div>
                <div className="project-info">
                    <h4>Project Duration :</h4>
                    <p>{selectedProject.Project_Duration}</p>
                </div>
                <div className="project-info">
                    <h4>Project Description :</h4>
                    <p>{selectedProject.Project_Description}</p>
                </div>
                <div className="project-info">
                    <h4>Project Tasks :</h4>
                    <div className="task-form">
                        {selectedProject.Project_Tasks.split('*').map((task, index) => (
                            <div key={index}>
                                <input type="checkbox" value={task} />
                                <label>{task}</label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SelectProject;
