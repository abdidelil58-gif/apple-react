
import { useState } from "react";

function StudentEditor() {
  const [students, setStudents] = useState([
    { id: 1, name: "Abdi" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Hana" }
  ]);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  function handleEdit(student) {
    setEditId(student.id);
    setEditName(student.name);
  }

  function handleUpdate(id) {
    setStudents(
      students.map((student) =>
        student.id === id
          ? { ...student, name: editName }
          : student
      )
    );

    setEditId(null);
    setEditName("");
  }
  function handleCancel() {
  setEditId(null);
  setEditName("");
}

  return (
    <div>
      <h2>Student Editor</h2>

      {students.map((student) => (
        <div key={student.id}>
          {editId === student.id ? (
            <>
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />

              <button onClick={() => handleUpdate(student.id)}>
                Save
              </button>
                <button onClick={handleCancel}>
            Cancel
          </button>
            </>
          ) : (
            <>
              <span>{student.name}</span>

              <button onClick={() => handleEdit(student)}>
                Edit
              </button>
            </>
          )}
        
        </div>
      ))}
    </div>
  );
}

export default StudentEditor;
