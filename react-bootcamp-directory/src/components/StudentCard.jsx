
function StudentCard(props) {
  return (
    <div className="student-card">
      <img
        src={props.image}
        alt={props.name}
      />

      <h2>{props.name}</h2>
      <p>Email: {props.email}</p>
      <p>Course: {props.course}</p>
      <p>Student ID: {props.studentId}</p>
    </div>
  );
}

export default StudentCard;
