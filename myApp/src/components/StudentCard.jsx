const StudentCard = ({ name, ID, department }) => {
  return (
    <div className="student-card">
      <h3> student name: {name}</h3>
      <p>ID is: {ID}</p>
      <p>Department is: {department}</p>
    </div>
  );
};

export default StudentCard;