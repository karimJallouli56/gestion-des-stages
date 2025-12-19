import '../App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

function TableStudentMana() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch data from the PHP backend
        axios.get('http://localhost/api/studentmana.php')
            .then(response => {
                setData(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching data:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="App">
            <table>
                <thead>
                    <tr>
                        <th>Id_Student</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Date_of_Birth</th>
                        <th>Email</th>
                        <th>Phone_Number</th>
                        <th>Educational_Level</th>
                        <th>Institute</th>
                        <th>Department</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((val, ind) => {
                        return (
                            <tr key={val.id} className={ind % 2 === 0 ? "tr2" : "tr1"}>
                                <td>{val.id_student}</td>
                                <td>{val.first_name}</td>
                                <td>{val.last_name}</td>
                                <td>{val.dob}</td>
                                <td>{val.email}</td>
                                <td>{val.phone}</td>
                                <td>{val.level_project}</td>
                                <td>{val.institute}</td>
                                <td>{val.department}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default TableStudentMana;
