import React from 'react';
import { useParams } from 'react-router-dom';

const studentsData = [
  { id: 1, name: 'Alice', course: 'math' },
  { id: 2, name: 'Bob', course: 'science' },
  { id: 3, name: 'Charlie', course: 'math' },
  { id: 4, name: 'Diana', course: 'science' },
];

const StudentDetails = () => {
  const { id } = useParams(); // get :id from URL
  const student = studentsData.find(s => s.id === parseInt(id));

  if (!student) return <p>Student not found</p>;

  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
    </div>
  );
};

export default StudentDetails;
