import { useEffect, useState } from 'react';
import ListaInstantes from './ListaInstantes';
import type { Instante } from './instante';
import { formatearHora } from './formatearHora';


export default function Reloj() {

    const [horaActual, setHoraActual] = useState<Date>(() => new Date());
    const [instantes, setInstantes] = useState<Instante[]>([]);

    useEffect(() => {

        const intervalo = window.setInterval(() => { setHoraActual(new Date()); }, 1000);
        return () => { window.clearInterval(intervalo); };

    }, []);

    function guardarInstante() {
        
        const fechaGuardada = new Date();

        setInstantes((anteriores) => [
            ...anteriores,
            {
                id: anteriores.length + 1,
                fecha: fechaGuardada,
            },
        ]);
    }

    return (
        <div className="reloj">
            <section className="panel-reloj">
                <h2>Hora actual</h2>

                <p className="hora-actual">
                    {formatearHora(horaActual)}
                </p>

                <button type="button" onClick={guardarInstante}>
                    Guardar instante
                </button>
                
            </section>

            <ListaInstantes instantes={instantes} />
        </div>
    );
}