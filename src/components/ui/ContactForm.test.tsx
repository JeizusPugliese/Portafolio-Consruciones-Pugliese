import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ContactForm from './ContactForm';

describe('ContactForm', () => {
  it('opens WhatsApp with encoded project context and announces status', () => {
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/nombre/i), {
      target: { value: 'Empresa Prisma' },
    });
    fireEvent.change(screen.getByLabelText(/correo/i), {
      target: { value: 'contacto@prisma.com' },
    });
    fireEvent.change(screen.getByLabelText(/teléfono/i), {
      target: { value: '3001234567' },
    });
    fireEvent.change(screen.getByLabelText(/cuéntanos tu proyecto/i), {
      target: { value: 'Necesitamos construir una casa campestre en Sabanagrande.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /enviar por whatsapp/i }));

    expect(open).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/573145778098?text='),
      '_blank',
      'noopener,noreferrer',
    );
    expect(decodeURIComponent(String(open.mock.calls[0][0] ?? ''))).toContain('Empresa Prisma');
    expect(screen.getByRole('status')).toHaveTextContent(/whatsapp/i);

    open.mockRestore();
  });
});
