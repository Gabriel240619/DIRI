import { useActionState, useEffect, useRef } from 'react';

import type { Program, StudentFormValues } from '../../entities/Student';

interface EnrolmentFormProps {
  chosenProgram: Program;
  firstName: string;
  lastName: string;
  btnTitle: string;
  onFirstNameChange: (value: string) => void;
  onLastNameChange: (value: string) => void;
  onStudentChanged: (values: StudentFormValues) => string | null;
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
  firstName,
  lastName,
  btnTitle,
  onFirstNameChange,
  onLastNameChange,
  onStudentChanged,
  onCancelEditing,
}: EnrolmentFormProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameInputRef.current?.focus();
  }, []);

  function registrar(
    _previousState: FormState,
    datos: FormData,
  ): FormState {
    const error = onStudentChanged({
      firstName: String(datos.get('fname') ?? ''),
      lastName: String(datos.get('lname') ?? ''),
    });

    return { error };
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
          onChange={(event) =>
            onFirstNameChange(event.target.value)
          }
          required
        />

        <label htmlFor="lname">Apellidos:</label>
        <input
          id="lname"
          name="lname"
          type="text"
          value={lastName}
          onChange={(event) =>
            onLastNameChange(event.target.value)
          }
          required
        />

        <div className="form-actions">
          <button type="submit">
            {pendiente ? 'Guardando...' : btnTitle}
          </button>

          <button
            type="button"
            onClick={onCancelEditing}
          >
            Cancelar
          </button>
        </div>
      </fieldset>

      {estado.error && (
        <p role="alert">{estado.error}</p>
      )}
    </form>
  );
}