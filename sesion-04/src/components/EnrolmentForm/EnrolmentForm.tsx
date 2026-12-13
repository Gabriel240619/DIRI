import { useActionState, useRef, useState } from "react";
import type { Program, Student } from '../../entities/Student';

interface EnrolmentFormProps {
  chosenProgram: Program;
  currentEnrolments: number;
  onChangeEnrolments: (updateEnrolments: number) => void;
  onStudentChanged: (student: Student) => void;
}

interface FormState {
    error: string | null;
    message: string;
}

const initialState: FormState = {
    error: null,
    message: '',
};

export default function EnrolmentForm({ chosenProgram, currentEnrolments, onChangeEnrolments, onStudentChanged }: EnrolmentFormProps) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const nameInputRef = useRef<HTMLInputElement>(null);

    function registrar(
        _previousState: FormState,
        datos: FormData,

    ): FormState {
        const nombre = String(datos.get('fname') ?? '').trim();
        const apellidos = String(datos.get('lname') ?? '').trim();

        if (nombre.length < 3) {
            return {
                error: 'El nombre debe tener al menos 3 caracteres',
                message: '',
            };
        
        }

        if (!apellidos) {
            return {
                error: 'El apellido es obligatorio',
                message: '',
            };
        }

        onChangeEnrolments(currentEnrolments + 1);

        onStudentChanged({
            firstName: nombre,
            lastName: apellidos,
            program: chosenProgram,
        });

        setFirstName('');
        setLastName('');
        nameInputRef.current?.focus();

        return {
            error: null,
            message: `Bienvenido/a ${nombre} ${apellidos}`,
        };
    }



    const [estado, accion, pendiente] = useActionState(
        registrar,
        initialState,
    );



    return (
        <form className="enrolForm" action={accion}>
            <h2>
                Datos del estudiante — {chosenProgram === 'UG' ? 'Grado' : 'Postgrado'}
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

                <button type="submit">
                    {pendiente ? 'Registrando...' : 'Registrar'}
                </button>
            </fieldset>

            {estado.error && <p role="alert">{estado.error}</p>}

            {estado.message && (
                <p role="status">{estado.message}</p>
            )}
        </form>
    );

}