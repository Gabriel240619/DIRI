import { useEffect, useRef } from 'react';

interface ModalNoEncontradoProps {
  abierto: boolean;
  onCerrar: () => void;
}

export default function ModalNoEncontrado({abierto, onCerrar,}: ModalNoEncontradoProps) {
  
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (abierto && !dialog.open) {
      dialog.showModal();
    } else if (!abierto && dialog.open) {
      dialog.close();
    }
  }, [abierto]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="titulo-no-encontrado"
      onCancel={(event) => {
        event.preventDefault();
        onCerrar();
      }}
    >
      <h2 id="titulo-no-encontrado">
        Item no encontrado
      </h2>

      <p>No se ha encontrado ningún item con ese ID o nombre.</p>

      <button type="button" onClick={onCerrar}>
        Cerrar
      </button>
    </dialog>
  );
}