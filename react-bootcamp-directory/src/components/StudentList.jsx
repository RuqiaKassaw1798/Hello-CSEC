
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  return (
    <div className="student-list-container">

      <p className="results-count">
        {students.length}{" "}
        {students.length === 1 ? "student" : "students"} found
      </p>

      {students.length > 0 ? (
        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.studentId}
              name={student.name}
              image={student.image}
              email={student.email}
              course={student.course}
              studentId={student.studentId}
            />
          ))}
        </div>
      ) : (
        <p className="no-results">
          No students found. Try another search.
        </p>
      )}

    </div>
  );
}

export default StudentList;
