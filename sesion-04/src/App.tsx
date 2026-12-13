import { useState } from 'react';
import type { ChangeEvent } from 'react';

import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';

import type { EnrolledStudent, Program, Student } from './entities/Student';

import './App.css';

export default function App() {
  const [program, setProgram] = useState<Program>('UG');
  const [ugEnrolments, setUGEnrolments] = useState(0);
  const [pgEnrolments, setPGEnrolments] = useState(0);
  const [student, setStudent] = useState<Student>();

  const [editingStudent, setEditingStudent] =
    useState<EnrolledStudent>();

  const [message, setMessage] = useState('');

  function handleChangeProgram(
    event: ChangeEvent<HTMLInputElement>,
  ): void {
    const value = event.target.value;

    if (value === 'UG' || value === 'PG') {
      setProgram(value);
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

  function handleStudentEditing(item: EnrolledStudent): void {
    setEditingStudent({ ...item });
    setProgram(item.program);
    setMessage('');
  }

  function handleCancelEditing(): void {
    setEditingStudent(undefined);
    setMessage('');
  }

  function handleStudentChanged(updatedStudent: Student): void {
    if (updatedStudent.id === undefined) {
      setMessage(
        `Bienvenido/a ${updatedStudent.firstName} ${updatedStudent.lastName}`,
      );
    } else {
      if (
        editingStudent !== undefined &&
        editingStudent.program !== updatedStudent.program
      ) {
        if (editingStudent.program === 'UG') {
          setUGEnrolments((anteriores) => anteriores - 1);
          setPGEnrolments((anteriores) => anteriores + 1);
        } else {
          setPGEnrolments((anteriores) => anteriores - 1);
          setUGEnrolments((anteriores) => anteriores + 1);
        }
      }

      setMessage(
        `Matrícula actualizada: ${updatedStudent.firstName} ${updatedStudent.lastName}`,
      );
    }

    setStudent(updatedStudent);
    setEditingStudent(undefined);
  }

  function handleStudentRemoved(item: EnrolledStudent): void {
    if (item.program === 'UG') {
      setUGEnrolments((anteriores) => anteriores - 1);
    } else {
      setPGEnrolments((anteriores) => anteriores - 1);
    }

    if (editingStudent?.id === item.id) {
      setEditingStudent(undefined);
    }

    setMessage(
      `Matrícula eliminada: ${item.firstName} ${item.lastName}`,
    );
  }

  return (
    <main className="app">
      <h1>Aplicación de matriculación</h1>

      <section className="programs">
        <ul className="ulEnrol">
          <li className="parentLabels">
            <label className="program-option">
              <input
                type="radio"
                value="UG"
                name="programGroup"
                checked={program === 'UG'}
                onChange={handleChangeProgram}
              />
              Grado
            </label>

            <label className="program-option">
              <input
                type="radio"
                value="PG"
                name="programGroup"
                checked={program === 'PG'}
                onChange={handleChangeProgram}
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
        onStudentChanged={handleStudentChanged}
        editingStudent={editingStudent}
        onCancelEditing={handleCancelEditing}
      />

      {message && <p role="status">{message}</p>}

      <EnrolList
        student={student}
        onStudentRemoved={handleStudentRemoved}
        onStudentEditing={handleStudentEditing}
      />
    </main>
  );
}