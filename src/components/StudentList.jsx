function StudentList() {
  const students = [
    { id: 1, name: "Abdi" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Hana" },
    { id: 4, name: "Sara" },
    { id: 5, name: "Daniel" },
    { id: 6, name: "Musa" },
    { id: 7, name: "Meron" },
    { id: 8, name: "John" }
  ];

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student.id}>
          <p>ID: {student.id}</p>
          <p>Name: {student.name}</p>
          <hr />
        </div>
      ))}

      <h3>Total Students: {students.length}</h3>
    </div>
  );
}

export default StudentList;