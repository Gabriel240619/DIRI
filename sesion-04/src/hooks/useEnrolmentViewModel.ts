import { useState, useSyncExternalStore } from 'react';
import { EnrolmentViewModel } from '../viewmodels/EnrolmentViewModel';

import type { Program, StudentFormValues } from '../entities/Student';

export function useEnrolmentViewModel() {
  const [viewModel] = useState(
    () => new EnrolmentViewModel(),
  );

  const snapshot = useSyncExternalStore(
    viewModel.subscribe,
    viewModel.getSnapshot,
  );

  return {
    ...snapshot,
    changeProgram: (program: Program) =>
      viewModel.changeProgram(program),
    changeFirstName: (firstName: string) =>
      viewModel.changeFirstName(firstName),
    changeLastName: (lastName: string) =>
      viewModel.changeLastName(lastName),
    saveStudent: (values: StudentFormValues) =>
      viewModel.saveStudent(values),
    startEditing: (id: string) =>
      viewModel.startEditing(id),
    cancelEditing: () =>
      viewModel.cancelEditing(),
    removeStudent: (id: string) =>
      viewModel.removeStudent(id),
  };
}