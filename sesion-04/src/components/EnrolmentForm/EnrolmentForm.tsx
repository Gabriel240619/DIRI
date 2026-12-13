import { useActionState, useEffect, useRef, useState } from 'react';
import type { EnrolledStudent, Program, Student } from '../../entities/Student';

interface EnrolmentFormProps {
  chosenProgram: Program;
  currentEnrolments: number;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
  editingStudent?: EnrolledStudent;
  onCancelEditing: () => void;
}

interface FormState {
  error: string | null;
}

const initialState: FormState = {
  error: null,
};

export default function EnrolmentForm({
  chosenProgram,
  currentEnrolments,
  onChangeEnrolments,
  onStudentChanged,
  editingStudent,
  onCancelEditing,
}: EnrolmentFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [editingStudentID, setEditingStudentID] =
    useState<string>();

  const [btnTitle, setBtnTitle] = useState('Registrar');
  const [showError, setShowError] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEditingStudentID(editingStudent?.id);
    setFirstName(editingStudent?.firstName ?? '');
    setLastName(editingStudent?.lastName ?? '');

    setBtnTitle(
      editingStudent === undefined ? 'Registrar' : 'Actualizar',
    );

    setShowError(false);
    nameInputRef.current?.focus();
  }, [editingStudent]);

  function limpiar(): void {
    setEditingStudentID(undefined);
    setFirstName('');
    setLastName('');
    setBtnTitle('Registrar');
    setShowError(false);
    nameInputRef.current?.focus();
  }

  function cancelar(): void {
    limpiar();
    onCancelEditing();
  }

  function registrar(
    _previousState: FormState,
    datos: FormData,
  ): FormState {
    const nombre = String(datos.get('fname') ?? '').trim();
    const apellidos = String(datos.get('lname') ?? '').trim();

    if (nombre.length < 3) {
      setShowError(true);

      return {
        error: 'El nombre debe tener al menos 3 caracteres',
      };
    }

    if (!apellidos) {
      setShowError(true);

      return {
        error: 'El apellido es obligatorio',
      };
    }

    if (editingStudentID === undefined) {
      onChangeEnrolments(currentEnrolments + 1);
    }

    onStudentChanged({
      id: editingStudentID,
      firstName: nombre,
      lastName: apellidos,
      program: chosenProgram,
    });

    limpiar();

    return {
      error: null,
    };
  }

  const [estado, accion, pendiente] = useActionState(
    registrar,
    initialState,
  );

  return (
    <form className="enrolForm" action={accion}>
      <h2>
        Datos del estudiante —{' '}
        {chosenProgram === 'UG' ? 'Grado' : 'Postgrado'}
      </h2>

      <fieldset disabled={pendiente}>
        <label htmlFor="fname">Nombre:</label>
        <input
          ref={nameInputRef}
          id="fname"
          name="fname"
          type="text"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          required
        />

        <label htmlFor="lname">Apellidos:</label>
        <input
          id="lname"
          name="lname"
          type="text"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
          required
        />

        <div className="form-actions">
          <button type="submit">
            {pendiente ? 'Guardando...' : btnTitle}
          </button>

          <button type="button" onClick={cancelar}>
            Cancelar
          </button>
        </div>
      </fieldset>

      {showError && estado.error && (
        <p role="alert">{estado.error}</p>
      )}
    </form>
  );
}