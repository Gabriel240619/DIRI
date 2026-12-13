import { EnrolmentModel } from '../models/EnrolmentModel';

import type { EnrolledStudent, Program, StudentFormValues } from '../entities/Student';

interface PresentationState {
  readonly program: Program;
  readonly firstName: string;
  readonly lastName: string;
  readonly editingStudentID: string | undefined;
  readonly formVersion: number;
  readonly message: string;
}

export interface EnrolmentSnapshot extends PresentationState {
  readonly students: EnrolledStudent[];
  readonly selectedEnrolments: number;
  readonly btnTitle: string;
}

export class EnrolmentViewModel {
  private readonly model: EnrolmentModel;
  private readonly subscribers = new Set<() => void>();

  private presentation: PresentationState = {
    program: 'UG',
    firstName: '',
    lastName: '',
    editingStudentID: undefined,
    formVersion: 0,
    message: '',
  };

  private snapshot: EnrolmentSnapshot;

  constructor(model: EnrolmentModel = new EnrolmentModel()) {
    this.model = model;
    this.snapshot = this.prepareSnapshot();
  }

  public getSnapshot = (): EnrolmentSnapshot => {
    return this.snapshot;
  };

  public subscribe = (callback: () => void): (() => void) => {
    this.subscribers.add(callback);

    return () => {
      this.subscribers.delete(callback);
    };
  };

  private prepareSnapshot(): EnrolmentSnapshot {
    const students = this.model.getStudents();

    return {
      ...this.presentation,
      students,
      selectedEnrolments: students.filter(
        (student) => student.program === this.presentation.program,
      ).length,
      btnTitle:
        this.presentation.editingStudentID === undefined
          ? 'Registrar'
          : 'Actualizar',
    };
  }

  private actualizar(cambios: Partial<PresentationState>): void {
    this.presentation = {
      ...this.presentation,
      ...cambios,
    };

    this.snapshot = this.prepareSnapshot();

    this.subscribers.forEach((callback) => callback());
  }

  public changeProgram(program: Program): void {
    this.actualizar({ program });
  }

  public changeFirstName(firstName: string): void {
    this.actualizar({ firstName });
  }

  public changeLastName(lastName: string): void {
    this.actualizar({ lastName });
  }

  public saveStudent(values: StudentFormValues): string | null {
    const result = this.model.saveStudent({
      ...values,
      id: this.presentation.editingStudentID,
      program: this.presentation.program,
    });

    if (result.ok === false) {
      return result.error;
    }

    const nombre =
      `${result.student.firstName} ${result.student.lastName}`;

    this.actualizar({
      firstName: '',
      lastName: '',
      editingStudentID: undefined,
      formVersion: this.presentation.formVersion + 1,
      message: result.created
        ? `Bienvenido/a ${nombre}`
        : `Matrícula actualizada: ${nombre}`,
    });

    return null;
  }

  public startEditing(id: string): void {
    const student = this.model.getStudentById(id);

    if (student === undefined) {
      return;
    }

    this.actualizar({
      program: student.program,
      firstName: student.firstName,
      lastName: student.lastName,
      editingStudentID: student.id,
      formVersion: this.presentation.formVersion + 1,
      message: '',
    });
  }

  public cancelEditing(): void {
    this.actualizar({
      firstName: '',
      lastName: '',
      editingStudentID: undefined,
      formVersion: this.presentation.formVersion + 1,
      message: '',
    });
  }

  public removeStudent(id: string): void {
    const eliminado = this.model.removeStudent(id);

    if (eliminado === undefined) {
      return;
    }

    if (this.presentation.editingStudentID === id) {
      this.actualizar({
        firstName: '',
        lastName: '',
        editingStudentID: undefined,
        formVersion: this.presentation.formVersion + 1,
        message:
          `Matrícula eliminada: ${eliminado.firstName} ${eliminado.lastName}`,
      });
    } else {
      this.actualizar({
        message:
          `Matrícula eliminada: ${eliminado.firstName} ${eliminado.lastName}`,
      });
    }
  }
}