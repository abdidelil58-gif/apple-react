
import { useState } from "react";

function StudentManager() {
  const [students, setStudents] = useState([
    { id: 1, name: "Abdi" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Hana" }
  ]);

  const [name, setName] = useState("");

  function handleAdd() {
    if (name.trim() === "") {
      alert("Enter student name");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name
    };

    setStudents([...students, newStudent]);
    setName("");
  }

  function handleDelete(id) {
    setStudents(
      students.filter((student) => student.id !== id)
    );
  }

  return (
    <div>
      <h2>Student Manager</h2>

      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <button onClick={handleAdd}>Add Student</button>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.id} - {student.name}

            <button onClick={() => handleDelete(student.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <h3>Total Students: {students.length}</h3>
    </div>
  );
}

export default StudentManager;
