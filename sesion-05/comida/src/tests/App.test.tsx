import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('Aplicación de comida rápida', () => {
    it('muestra cuatro productos con sus nombres y existencias al iniciar', () => {
        render(<App />);

        const productos = screen.getAllByRole('listitem');
        expect(productos).toHaveLength(4);

        const hamburguesa = screen.getByText('Hamburguesa de Pollo').closest('li')!;
        expect(hamburguesa).toHaveTextContent('Existencias: 40');

        const helado = screen.getByText('Helado').closest('li')!;
        expect(helado).toHaveTextContent('Existencias: 15');

        expect(screen.getByText('Hamburguesa Vegana')).toBeInTheDocument();
        expect(screen.getByText('Patatas Fritas')).toBeInTheDocument();
    });

    it('muestra cuatro productos y sus precios al pulsar Pedir Comida', async () => {
        const user = userEvent.setup();
        render(<App />);

        await user.click(screen.getByRole('button', { name: 'Pedir Comida' }));

        const carta = await screen.findByRole('list');
        const productos = within(carta).getAllByRole('listitem');
        expect(productos).toHaveLength(4);

        const hamburguesa = within(carta)
        .getByRole('heading', { name: 'Hamburguesa de Pollo' })
        .closest('li')!;
        expect(hamburguesa).toHaveTextContent('24.00 $');

        const patatas = within(carta)
        .getByRole('heading', { name: 'Patatas Fritas' })
        .closest('li')!;
        expect(patatas).toHaveTextContent('5.00 $');
    });

    it('actualiza el total al escribir la cantidad de hamburguesas de pollo', async () => {
        const user = userEvent.setup();
        render(<App />);

        await user.click(screen.getByRole('button', { name: 'Pedir Comida' }));

        const hamburguesa = await screen.findByRole('heading', {
        name: 'Hamburguesa de Pollo',
        });
        const producto = hamburguesa.closest('li')!;
        await user.click(within(producto).getByRole('button', { name: 'Seleccionar' }));

        const cantidad = screen.getByRole('spinbutton', { name: /cantidad/i });
        const total = screen.getByText('Total:');

        expect(cantidad).toHaveValue(1);
        expect(total).toHaveTextContent('Total: 24.00 $');

        await user.clear(cantidad);
        await user.type(cantidad, '5');

        expect(cantidad).toHaveValue(5);
        expect(total).toHaveTextContent('Total: 120.00 $');
    });
});