import { useEffect, useRef, useState } from 'react';
import { DataGrid, DataGridHeader, DataGridHeaderCell, DataGridBody, DataGridRow, DataGridCell, createTableColumn } from '@fluentui/react-components';

import type { TableColumnDefinition } from '@fluentui/react-components';
import type { EnrolledStudent, Student } from '../../entities/Student';

import { MdEdit, MdDelete } from 'react-icons/md';

interface EnrolListProps {
  student?: Student;
  onStudentRemoved: (student: EnrolledStudent) => void;
  onStudentEditing: (student: EnrolledStudent) => void;
}

export default function EnrolList({ student, onStudentRemoved, onStudentEditing }: EnrolListProps) {

  const [items, setItems] = useState<EnrolledStudent[]>([]);

  const lastProcessedStudent = useRef<Student | undefined>(
    undefined,
  );

  useEffect(() => {
    if (
      student === undefined ||
      lastProcessedStudent.current === student
    ) {
      return;
    }

    lastProcessedStudent.current = student;

    if (student.id === undefined) {
      const nuevo: EnrolledStudent = {
        ...student,
        id: crypto.randomUUID(),
      };

      setItems((anteriores) => [...anteriores, nuevo]);
    } else {
      const actualizado: EnrolledStudent = {
        ...student,
        id: student.id,
      };

      setItems((anteriores) =>
        anteriores.map((item) =>
          item.id === actualizado.id ? actualizado : item,
        ),
      );
    }
  }, [student]);


  function handleDelete(item: EnrolledStudent): void {
    setItems((anteriores) =>
      anteriores.filter((student) => student.id !== item.id),
    );

    onStudentRemoved(item);
  }


  function handleEdit(item: EnrolledStudent): void {
    onStudentEditing(item);
  }


  const columns: TableColumnDefinition<EnrolledStudent>[] = [
    createTableColumn<EnrolledStudent>({
      columnId: 'firstName',
      renderHeaderCell: () => 'Nombre',
      renderCell: (item) => item.firstName,
    }),
    createTableColumn<EnrolledStudent>({
      columnId: 'lastName',
      renderHeaderCell: () => 'Apellidos',
      renderCell: (item) => item.lastName,
    }),
    createTableColumn<EnrolledStudent>({
      columnId: 'program',
      renderHeaderCell: () => 'Estudios',
      renderCell: (item) =>
        item.program === 'UG' ? 'Grado' : 'Postgrado',
    }),
    createTableColumn<EnrolledStudent>({
      columnId: 'actions',
      renderHeaderCell: () => 'Acciones',
      renderCell: (item) => (
        <div className="row-actions">
          <button
            type="button"
            onClick={() => handleEdit(item)}
            aria-label={`Editar a ${item.firstName} ${item.lastName}`}
          >
            <MdEdit aria-hidden="true" />
            Editar
          </button>

          <button
            type="button"
            onClick={() => handleDelete(item)}
            aria-label={`Borrar a ${item.firstName} ${item.lastName}`}
          >
            <MdDelete aria-hidden="true" />
            Borrar
          </button>
        </div>
      ),
    }),
  ];

  return (
    <section className="enrolList">
      <h2 id="titulo-lista">Estudiantes matriculados</h2>

      {items.length === 0 ? (
        <p>Todavía no hay estudiantes matriculados.</p>
      ) : (
        <DataGrid
          items={items}
          columns={columns}
          getRowId={(item) => item.id}
          aria-labelledby="titulo-lista"
        >
          <DataGridHeader>
            <DataGridRow>
              {({ renderHeaderCell }) => (
                <DataGridHeaderCell>
                  {renderHeaderCell()}
                </DataGridHeaderCell>
              )}
            </DataGridRow>
          </DataGridHeader>

          <DataGridBody<EnrolledStudent>>
            {({ item, rowId }) => (
              <DataGridRow<EnrolledStudent> key={rowId}>
                {({ renderCell }) => (
                  <DataGridCell>
                    {renderCell(item)}
                  </DataGridCell>
                )}
              </DataGridRow>
            )}
          </DataGridBody>
        </DataGrid>
      )}
    </section>
  );
}