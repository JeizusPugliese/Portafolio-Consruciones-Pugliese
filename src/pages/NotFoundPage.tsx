import { ArrowRight } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <section className="container py-28">
      <Reveal className="surface-card p-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sand-500">
          404
        </p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink-950">
          La página que buscas no existe.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ink-600">
          Volvamos al inicio o revisa el portafolio actualizado.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to="/">
            Ir al inicio
            <ArrowRight size={16} />
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
