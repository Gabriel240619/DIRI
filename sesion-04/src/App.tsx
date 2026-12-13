import { useState } from 'react';
import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import type { Program, Student } from './entities/Student';
import './App.css';

export default function App() {
  const [program, setProgram] = useState<Program>('UG');

  const [enrolments, setEnrolments] = useState<Record<Program, number>>({
    UG: 0,
    PG: 0,
  });

  function handleStudentChanged(student: Student): string | null {
    setEnrolments((anteriores) => ({
      ...anteriores,
      [student.program]: anteriores[student.program] + 1,
    }));

    return null;
  }

  return (
    <main className="app">
      <h1>Aplicación de matriculación</h1>

      <section className="programs">
        <label htmlFor="program">
          Selecciona el tipo de estudio:
        </label>

        <select
          id="program"
          value={program}
          onChange={(event) =>
            setProgram(event.target.value as Program)
          }
        >
          <option value="UG">Grado</option>
          <option value="PG">Postgrado</option>
        </select>

        <p>Matriculaciones actuales: {enrolments[program]}</p>
      </section>

      <EnrolmentForm
        chosenProgram={program}
        onStudentChanged={handleStudentChanged}
      />
    </main>
  );
}