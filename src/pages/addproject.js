import "../App.css";
import React, { useState } from "react";
import Adminmenu from "../component/adminmenu";

class Etudiantspace1 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tasks: [],
      taskInput: ""
    };
  }

  handleTaskInputChange = (event) => {
    this.setState({ taskInput: event.target.value });
  };

  addTask = () => {
    if (this.state.taskInput.trim() !== "") {
      this.setState((prevState) => ({
        tasks: [...prevState.tasks, prevState.taskInput],
        taskInput: ""
      }));
    }
  };

  handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    // Add tasks to the formData
    this.state.tasks.forEach((task, index) => {
      formData.append(`task_${index}`, task);
    });

    fetch("http://localhost/api/addproject.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        alert(data);
      });
  };

  render() {
    return (
      <div>
        <Adminmenu />
        <div className="information2">
          <span className="main-space">
            <div className="form-container">
              <div className="form-content">
                <h2>Add Project</h2>
                <form className="register-form" onSubmit={this.handleSubmit}>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="name">Project Name</label>
                      <input
                        className="search-input"
                        type="text"
                        id="name"
                        name="name_project"
                        required
                      />
                    </div>
                    <div className="form-group2">
                      <label htmlFor="id_project">Id_project</label>
                      <input
                        className="search-input"
                        type="text"
                        id="id_project"
                        name="id_project"
                        required
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="duree">Project Duration</label>
                      <input
                        className="search-input"
                        type="tel"
                        id="phone"
                        name="dura_project"
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="description">Project Description</label>
                      <textarea
                        className="search-input"
                        name="desc_project"
                        placeholder="Project Description"
                        rows="10"
                        cols="68"
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="taskInput">Add Task</label>
                      <input
                        className="search-input"
                        type="text"
                        id="taskInput"
                        value={this.state.taskInput}
                        onChange={this.handleTaskInputChange}
                      />
                      <button type="button" onClick={this.addTask}>
                        Add Task
                      </button>
                    </div>
                  </div>
                  <div className="task-list">
                    <h3>Tasks:</h3>
                    <ul>
                      {this.state.tasks.map((task, index) => (
                        <li key={index}>{task}</li>
                      ))}
                    </ul>
                  </div>
                  <button className="button" type="submit">
                    Save Information
                  </button>
                </form>
              </div>
            </div>
          </span>
        </div>
      </div>
    );
  }
}

export default Etudiantspace1;
