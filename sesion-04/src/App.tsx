import EnrolmentForm from './components/EnrolmentForm/EnrolmentForm';
import EnrolList from './components/EnrolList/EnrolList';
import { useEnrolmentViewModel } from './hooks/useEnrolmentViewModel';

import './App.css';

export default function App() {
  const {
    students,
    program,
    firstName,
    lastName,
    formVersion,
    message,
    selectedEnrolments,
    btnTitle,
    changeProgram,
    changeFirstName,
    changeLastName,
    saveStudent,
    startEditing,
    cancelEditing,
    removeStudent,
  } = useEnrolmentViewModel();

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
                onChange={() => changeProgram('UG')}
              />
              Grado
            </label>

            <label className="program-option">
              <input
                type="radio"
                value="PG"
                name="programGroup"
                checked={program === 'PG'}
                onChange={() => changeProgram('PG')}
              />
              Postgrado
            </label>
          </li>

          <li>
            Matriculaciones actuales: {selectedEnrolments}
          </li>
        </ul>
      </section>

      <EnrolmentForm
        key={formVersion}
        chosenProgram={program}
        firstName={firstName}
        lastName={lastName}
        btnTitle={btnTitle}
        onFirstNameChange={changeFirstName}
        onLastNameChange={changeLastName}
        onStudentChanged={saveStudent}
        onCancelEditing={cancelEditing}
      />

      {message && <p role="status">{message}</p>}

      <EnrolList
        items={students}
        onStudentRemoved={removeStudent}
        onStudentEditing={startEditing}
      />
    </main>
  );
}