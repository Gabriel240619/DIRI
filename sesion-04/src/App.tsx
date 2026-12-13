import { useState } from 'react';
import type { FormEvent } from 'react';

import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';

import type { EnrolledStudent, Program, Student } from './entities/Student';

import './App.css';

export default function App() {
  const [program, setProgram] = useState<Program>('UG');
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  const [student, setStudent] = useState<Student>();

  function handleChangeProgram(
    event: FormEvent<HTMLLIElement>,
  ): void {
    const input = event.target as HTMLInputElement;

    if (input.value === 'UG' || input.value === 'PG') {
      setProgram(input.value);
    }
  }

  function handleChangeEnrolments(updateEnrolments: number): void {
    if (program === 'UG') {
      setUGEnrolments(updateEnrolments);
    } else {
      setPGEnrolments(updateEnrolments);
    }
  }

  function selectedEnrolments(): number {
    return program === 'UG' ? ugEnrolments : pgEnrolments;
  }

  function handleStudentRemoved(student: EnrolledStudent): void {
    if (student.program === 'UG') {
      setUGEnrolments((anteriores) => anteriores - 1);
    } else {
      setPGEnrolments((anteriores) => anteriores - 1);
    }
  }

  return (
    <main className="app">
      <h1>Aplicación de matriculación</h1>

      <section className="programs">
        <ul className="ulEnrol">
          <li
            className="parentLabels"
            onChange={handleChangeProgram}
          >
            <label className="program-option">
              <input
                type="radio"
                value="UG"
                name="programGroup"
                defaultChecked
              />
              Grado
            </label>

            <label className="program-option">
              <input
                type="radio"
                value="PG"
                name="programGroup"
              />
              Postgrado
            </label>
          </li>

          <li>
            Matriculaciones actuales: {selectedEnrolments()}
          </li>
        </ul>
      </section>

      <EnrolmentForm
        chosenProgram={program}
        currentEnrolments={selectedEnrolments()}
        onChangeEnrolments={handleChangeEnrolments}
        onStudentChanged={setStudent}
      />

      <EnrolList student={student} onStudentRemoved={handleStudentRemoved} />
    </main>
  );
}