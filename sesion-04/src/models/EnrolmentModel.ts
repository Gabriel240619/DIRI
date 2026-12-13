import type { EnrolledStudent, Student } from '../entities/Student';

export type SaveStudentResult =
  | {
      ok: true;
      student: EnrolledStudent;
      created: boolean;
    }
  | {
      ok: false;
      error: string;
    };

export class EnrolmentModel {
  private students: EnrolledStudent[] = [];

  public getStudents(): EnrolledStudent[] {
    return this.students.map((student) => ({ ...student }));
  }

  public getStudentById(id: string): EnrolledStudent | undefined {
    const student = this.students.find((item) => item.id === id);

    return student === undefined ? undefined : { ...student };
  }

  public saveStudent(student: Student): SaveStudentResult {
    const firstName = student.firstName.trim();
    const lastName = student.lastName.trim();

    if (firstName.length < 3) {
      return {
        ok: false,
        error: 'El nombre debe tener al menos 3 caracteres',
      };
    }

    if (!lastName) {
      return {
        ok: false,
        error: 'El apellido es obligatorio',
      };
    }

    if (student.program !== 'UG' && student.program !== 'PG') {
      return {
        ok: false,
        error: 'El programa de estudios no es válido',
      };
    }

    if (student.id === undefined) {
      const nuevo: EnrolledStudent = {
        id: crypto.randomUUID(),
        firstName,
        lastName,
        program: student.program,
      };

      this.students = [...this.students, nuevo];

      return {
        ok: true,
        student: { ...nuevo },
        created: true,
      };
    }

    const id = student.id;

    if (!this.students.some((item) => item.id === id)) {
      return {
        ok: false,
        error: 'La matrícula que intentas actualizar ya no existe',
      };
    }

    const actualizado: EnrolledStudent = {
      id,
      firstName,
      lastName,
      program: student.program,
    };

    this.students = this.students.map((item) =>
      item.id === id ? actualizado : item,
    );

    return {
      ok: true,
      student: { ...actualizado },
      created: false,
    };
  }

  public removeStudent(id: string): EnrolledStudent | undefined {
    const eliminado = this.getStudentById(id);

    if (eliminado === undefined) {
      return undefined;
    }

    this.students = this.students.filter(
      (student) => student.id !== id,
    );

    return eliminado;
  }
}