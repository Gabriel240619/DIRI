export type Program = 'UG' | 'PG';

export interface Student {
    id?: string;
    firstName: string;
    lastName: string;
    program: Program;
}

export type EnrolledStudent = Student & {
    id: string;
};

export type StudentFormValues = Pick<
  Student,
  'firstName' | 'lastName'
>;