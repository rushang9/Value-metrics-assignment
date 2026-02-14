import React, { useEffect, useState } from "react";
import axios from "axios";

const Admin = ({ refreshTrigger }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, [refreshTrigger]); 

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost/api/getStudents.php"
    );
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    await axios.post(
      "http://localhost/api/delete.php",
      { id }
    );
    fetchStudents();
  };

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
  <div key={student.id}>
    {student.First_name} {student.Last_name}
    <button onClick={() => deleteStudent(student.id)}>
      Delete
    </button>
  </div>
))}
    </div>
  );
};

export default Admin;
