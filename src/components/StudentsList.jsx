import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const studentsData = [
  { id: 1, name: 'Alice', course: 'math' },
  { id: 2, name: 'Bob', course: 'science' },
  { id: 3, name: 'Charlie', course: 'math' },
  { id: 4, name: 'Diana', course: 'science' },
];

const StudentsList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const courseFilter = searchParams.get('course'); // read ?course=...

  // filter students by course if query param exists
  const filteredStudents = courseFilter
    ? studentsData.filter(student => student.course === courseFilter)
    : studentsData;

  return (
    <div>
      <h2>Students List</h2>

      {/* Filter buttons (update query param) */}
      <div style={{ marginBottom: '1rem' }}>
        <button onClick={() => setSearchParams({ course: 'math' })}>Math</button>
        <button onClick={() => setSearchParams({ course: 'science' })}>Science</button>
        <button onClick={() => setSearchParams({})}>All</button>
      </div>

      <ul>
        {filteredStudents.map(student => (
          <li key={student.id}>
            <Link to={`${student.id}`}>{student.name} ({student.course})</Link>
            {/* Link goes to /dashboard/students/:id */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentsList;
