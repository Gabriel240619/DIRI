import { DataGrid, DataGridHeader, DataGridHeaderCell, DataGridBody, DataGridRow, DataGridCell, createTableColumn } from '@fluentui/react-components';

import type { TableColumnDefinition } from '@fluentui/react-components';
import type { EnrolledStudent } from '../../entities/Student';

import { MdEdit, MdDelete } from 'react-icons/md';

interface EnrolListProps {
  items: EnrolledStudent[];
  onStudentRemoved: (id: string) => void;
  onStudentEditing: (id: string) => void;
}

export default function EnrolList({
  items,
  onStudentRemoved,
  onStudentEditing,
}: EnrolListProps) {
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
            onClick={() => onStudentEditing(item.id)}
            aria-label={`Editar a ${item.firstName} ${item.lastName}`}
          >
            <MdEdit aria-hidden="true" />
            Editar
          </button>

          <button
            type="button"
            onClick={() => onStudentRemoved(item.id)}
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