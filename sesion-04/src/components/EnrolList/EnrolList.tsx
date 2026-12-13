import { useEffect, useRef, useState } from 'react';
import { DataGrid, DataGridHeader, DataGridHeaderCell, DataGridBody, DataGridRow, DataGridCell, createTableColumn } from '@fluentui/react-components';

import type { TableColumnDefinition } from '@fluentui/react-components';
import type { EnrolledStudent, Student } from '../../entities/Student';

interface EnrolListProps {
  student?: Student;
}

export default function EnrolList({ student }: EnrolListProps) {

  const [items, setItems] = useState<EnrolledStudent[]>([]);

  const lastProcessedStudent = useRef<Student | undefined>(
    undefined,
  );

  useEffect(() => {
    if (
      student === undefined ||
      student.id !== undefined ||
      lastProcessedStudent.current === student
    ) {
      return;
    }

    lastProcessedStudent.current = student;

    const nuevo: EnrolledStudent = {
      ...student,
      id: crypto.randomUUID(),
    };

    setItems((anteriores) => [...anteriores, nuevo]);
  }, [student]);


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