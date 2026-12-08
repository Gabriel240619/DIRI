import { useEffect, useState } from 'react';
import ListaInstantes from './ListaInstantes';
import type { Instante } from './instante';
import { formatearHora } from './formatearHora';

interface InstanteAlmacenado {
    id: number;
    fecha: string;
}

export default function Reloj() {

    const [horaActual, setHoraActual] = useState<Date>(() => new Date());
    const [instantes, setInstantes] = useState<Instante[]>(() => {
        try {
            const datosGuardados = localStorage.getItem('instantes');

            if (datosGuardados === null) {
                return [];
            }

            const instantesGuardados: InstanteAlmacenado[] = JSON.parse(datosGuardados);

            return instantesGuardados.map((instante) => ({
                id: instante.id,
                fecha: new Date(instante.fecha),
            }));
        } catch (error) {
            console.error('No se pudieron recuperar los instantes:', error);
            return [];
        }
    });

    useEffect(() => {

        const intervalo = window.setInterval(() => { setHoraActual(new Date()); }, 1000);
        return () => { window.clearInterval(intervalo); };

    }, []);

    useEffect(() => {
        localStorage.setItem('instantes', JSON.stringify(instantes));
    }, [instantes]);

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