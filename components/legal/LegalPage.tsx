import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL_INFORMATION } from "@/constants/legal";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  summary: string;
  children: React.ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  summary,
  children,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 pb-24 pt-36 text-white">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition-colors hover:text-green-400"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Volver al inicio
        </Link>

        <header className="border-b border-white/10 pb-10">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-green-500">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">
            {summary}
          </p>
          <p className="mt-5 text-sm text-gray-500">
            Última actualización: {LEGAL_INFORMATION.privacyVersion}
          </p>
        </header>

        <div className="legal-content mt-12 space-y-12">{children}</div>
      </article>
    </main>
  );
}
type LegalSectionProps = {
  id?: string;
  title: string;
  children: React.ReactNode;
};

export function LegalSection({ id, title, children }: LegalSectionProps) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
      <div className="mt-5 space-y-4 leading-7 text-gray-300">{children}</div>
    </section>
  );
}
