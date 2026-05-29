import { Send } from 'lucide-react';
import type { ChangeEvent, FormEvent } from 'react';
import { useMemo, useState } from 'react';
import services from '../../data/services';
import { company } from '../../data/site';
import { Button } from './Button';

type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  phone: '',
  service: services[0].title,
  message: '',
};

export default function ContactForm() {
  const [formValues, setFormValues] = useState<ContactFormValues>(initialValues);
  const [feedback, setFeedback] = useState('');

  const whatsappUrl = useMemo(() => {
    const messageLines = [
      `Hola, soy ${formValues.name || 'un potencial cliente'}.`,
      `Servicio de interés: ${formValues.service}.`,
      `Correo: ${formValues.email || 'No informado'}.`,
      `Teléfono: ${formValues.phone || 'No informado'}.`,
      '',
      formValues.message || 'Quiero solicitar una asesoría para mi proyecto.',
    ];

    return `https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(messageLines.join('\n'))}`;
  }, [formValues]);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name as keyof ContactFormValues]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback('Abrimos WhatsApp con tu solicitud precargada para continuar la conversación.');
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (popup) {
      popup.opener = null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-describedby="contact-feedback">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium text-ink-800">
          Nombre
          <input
            type="text"
            name="name"
            required
            value={formValues.name}
            onChange={handleChange}
            autoComplete="name"
            placeholder="Tu nombre o empresa"
            className="mt-2 w-full rounded-2xl border border-black/8 bg-sand-50 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-500"
          />
        </label>
        <label className="block text-sm font-medium text-ink-800">
          Correo
          <input
            type="email"
            name="email"
            required
            value={formValues.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="nombre@empresa.com"
            className="mt-2 w-full rounded-2xl border border-black/8 bg-sand-50 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-500"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-medium text-ink-800">
          Teléfono
          <input
            type="tel"
            name="phone"
            value={formValues.phone}
            onChange={handleChange}
            autoComplete="tel"
            placeholder={company.phoneDisplay}
            className="mt-2 w-full rounded-2xl border border-black/8 bg-sand-50 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-500"
          />
        </label>
        <label className="block text-sm font-medium text-ink-800">
          Tipo de servicio
          <select
            name="service"
            value={formValues.service}
            onChange={handleChange}
            className="mt-2 w-full rounded-2xl border border-black/8 bg-sand-50 px-4 py-3 text-sm text-ink-950"
          >
            {services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-ink-800">
        Cuéntanos tu proyecto
        <textarea
          name="message"
          required
          rows={5}
          value={formValues.message}
          onChange={handleChange}
          placeholder="Ubicación, alcance, plazo esperado y objetivos del proyecto."
          className="mt-2 w-full rounded-[1.5rem] border border-black/8 bg-sand-50 px-4 py-3 text-sm text-ink-950 placeholder:text-ink-500"
        />
      </label>

      <div className="flex flex-col items-start gap-3">
        <Button type="submit">
          Enviar por WhatsApp
          <Send size={16} />
        </Button>
        {feedback && (
          <p id="contact-feedback" role="status" aria-live="polite" className="text-sm text-ink-600">
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
