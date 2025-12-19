import "../App.css";
import React from "react";
import Etudiantmenue from "../component/etudiantmenu";

class Etudiantspace1 extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      formData: {
        first_name: "vev",
        last_name: "veve",
        phone: "vv",
        dob: "hbh",
        email: "vveve",
        level_project: "vv",
        institute: "vvv",
        department: "vvv",
        id_project: "fefe",
        id_student: "efev",
      },
      isLoaded: false,
    };
  }

  componentDidMount() {
    fetch("http://localhost/api/getProfileData.php")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ formData: data[0], isLoaded: true });
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        this.setState({ isLoaded: true });
      });
  }

  handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetch("http://localhost/api/profileedit.php", {
      method: "POST",
      body: formData,
    })
      .then((response) => response.text())
      .then((data) => {
        alert(data);
      })
      .catch((error) => {
        console.error("Error submitting form:", error);
      });
  };

  render() {
    const { formData, isLoaded } = this.state;
    if (!isLoaded) {
      return <div>Loading...</div>;
    }
    return (
      <div>
        <Etudiantmenue />
        <div className="information2">
          <span className="main-space">
            <div className="form-container">
              <div className="form-content">
                <h2>Profile Form</h2>
                <form className="register-form" onSubmit={this.handleSubmit}>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="first_name">First Name</label>
                      <input
                        className="search-input"
                        type="text"
                        id="first_name"
                        name="first_name"
                        defaultValue={formData.first_name || ""}
                        required={!formData.first_name}
                      />
                    </div>
                    <div className="form-group2">
                      <label htmlFor="last_name">Last Name</label>
                      <input
                        className="search-input"
                        type="text"
                        id="last_name"
                        name="last_name"
                        defaultValue={formData.last_name || ""}
                        required={!formData.last_name}
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        className="search-input"
                        type="tel"
                        id="phone"
                        name="phone"
                        defaultValue={formData.phone || ""}
                        required={!formData.phone}
                      />
                    </div>
                    <div className="form-group2">
                      <label htmlFor="dob">Date of Birth</label>
                      <input
                        className="search-input"
                        type="date"
                        id="dob"
                        name="dob"
                        defaultValue={formData.dob || ""}
                        required={!formData.dob}
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="email">Email</label>
                      <input
                        className="search-input"
                        type="email"
                        id="email"
                        name="email"
                        defaultValue={formData.email || ""}
                        required={!formData.email}
                      />
                    </div>
                    <div className="form-group2">
                      <label htmlFor="level_project">Educational Level</label>
                      <input
                        className="search-input"
                        type="text"
                        id="level_project"
                        name="level_project"
                        defaultValue={formData.level_project || ""}
                        required={!formData.level_project}
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="institute">Institute</label>
                      <input
                        className="search-input"
                        type="text"
                        id="institute"
                        name="institute"
                        defaultValue={formData.institute || ""}
                        required={!formData.institute}
                      />
                    </div>
                    <div className="form-group2">
                      <label htmlFor="department">Department</label>
                      <input
                        className="search-input"
                        type="text"
                        id="department"
                        name="department"
                        defaultValue={formData.department || ""}
                        required={!formData.department}
                      />
                    </div>
                  </div>
                  <div className="dispaly">
                    <div className="form-group2">
                      <label htmlFor="id_project">Id project</label>
                      <input
                        className="search-input"
                        type="text"
                        id="id_project"
                        name="id_project"
                        defaultValue={formData.id_project || ""}
                        required={!formData.id_project}
                      />
                    </div>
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
