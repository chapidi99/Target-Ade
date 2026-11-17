import LoggedInPraxis from "../components/LoggedInPraxis";
import LogoutButton from "../components/LogoutButton";


import Link from "next/link";
import {
  ClipboardCheck,
  FileText,
  ArrowRight,
  Home,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export default function TargetPlatformPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900">

      {/* Header */}
      {/* Header */}
<header className="bg-[#0a4279]">
  <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      
      {/* Left side */}
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-100">
          <Sparkles className="h-3.5 w-3.5" />
          TARGET-ADE
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          TARGET - ADE Platform
        </h1>

        <p className="mt-3 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
          Zentrale Materialien und digitale Hilfen zur Vorbereitung,
          Durchführung und Unterstützung der TARGET-ADE Studie.
        </p>
      </div>

      {/* Right side */}
      <div className="ml-auto flex flex-col items-end gap-2">
        
        {/* Logout above */}
        <LogoutButton
  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-rose-300/40 bg-rose-500/20 text-rose-100 transition hover:bg-rose-500/30 hover:text-white"
/>

        {/* Navigation row */}
        <div className="flex flex-wrap items-center justify-end gap-3">
          <LoggedInPraxis
            className="inline-flex items-center rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-base font-semibold text-white"
          />

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-base font-semibold text-white transition hover:bg-white/20"
          >
            <Home className="h-4 w-4" />
            Startseite
          </Link>

          <Link
            href="/target-app"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-base font-semibold text-white transition hover:bg-white/20"
          >
            TARGET-ADE App
          </Link>
        </div>
      </div>

    </div>
  </div>
</header>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Materialien auf einen Blick
          </h2>

          <p className="mt-3 text-lg leading-8 text-slate-600">
            Die Plattform
            bündelt Materialien für die Vorbereitung auf die Studie sowie
            Informationsmaterialien für Patient*innen.
          </p>
        </div>

        {/* Main Feature Cards */}
        <div className="grid items-start gap-8 lg:grid-cols-2">

         {/* Vorbereitung */}
<div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
  <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-[5rem] bg-blue-50" />

  <div className="relative">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
      <ClipboardCheck className="h-8 w-8" />
    </div>

    <div className="mt-6">
      <h3 className="mt-2 text-2xl font-bold text-slate-900">
        Studienmaterialien
      </h3>

      <p className="mt-3 text-lg leading-8 text-slate-600">
        Materialien zur Vorbereitung auf die TARGET-ADE Studie,
        einschließlich relevanter Informationen und Unterlagen für die
        Durchführung.
      </p>
    </div>

    {/* PDF Links */}
    <div className="mt-7 space-y-3">

      {/* Flyer Patientenrekrutierung */}
      <a
        href="/Vorbereitung/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-blue-600" />

          <span className="text-lg font-semibold text-slate-700">
            Einführungsschulung
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
      </a>


      {/* Flyer Patientenrekrutierung */}
      <a
        href="/Vorbereitung/Flyer_Patientenrekrutierung.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-blue-600" />

          <span className="text-lg font-semibold text-slate-700">
            Patientenrekrutierung: Flyer TARGET-ADE
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
      </a>

      {/* Infoblatt Studienteilnahme */}
      <a
        href="/Vorbereitung/Infoblatt_Studienteilnahme_Wartezimmer.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-blue-600" />

          <span className="text-lg font-semibold text-slate-700">
            Patientenrekrutierung: Flyer Wartezimmer
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
      </a>

      {/* Patienten-Einverständniserklärung */}
      <a
        href="/Vorbereitung/Patienten_Einverstaendniserklaerung.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-blue-600" />

          <span className="text-lg font-semibold text-slate-700">
            Patienten-Einverständniserklärung
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
      </a>

      {/* Rekrutierungsgespräch mit Patient*innen */}
      <a
        href="/Vorbereitung/Rekrutierungsgespraech_mit_Patientinnen.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-blue-300 hover:bg-blue-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-blue-600" />

          <span className="text-lg font-semibold text-slate-700">
            Patientenrekrutierung: Leitfaden zur Ansprache
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-600" />
      </a>

    </div>

    <p className="mt-5 text-sm leading-5 text-slate-500">
      Die Dokumente werden als PDF in einem neuen Browser-Tab geöffnet.
    </p>
  </div>
</div>

        {/* Patientenmaterialien */}
<div className="relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
  <div className="absolute right-0 top-0 h-40 w-40 rounded-bl-[5rem] bg-emerald-50" />

  <div className="relative">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
      <FileText className="h-8 w-8" />
    </div>

    <div className="mt-6">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
       
      </span>

      <h3 className="mt-2 text-2xl font-bold text-slate-900">
        Patientenmaterialien
      </h3>

      <p className="mt-3 text-lg leading-8 text-slate-600">
        Informations- und Unterstützungsmaterialien für Patient*innen
        im Rahmen der TARGET-ADE Studie.
      </p>
    </div>

    {/* PDF Links */}
    <div className="mt-7 space-y-3">

      <a
        href="/Patientenmaterialien/Broschuere_Gastrointestinale_Blutung.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
          <span className="text-lg font-semibold text-slate-700">
            Broschüre – Gastrointestinale Blutung
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
      </a>

      <a
        href="/Patientenmaterialien/Broschuere_Wie_kommt_es_zur_Multimedikation.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
          <span className="text-lg font-semibold text-slate-700">
            Broschüre – Wie kommt es zur Multimedikation?
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
      </a>

      <a
        href="/Patientenmaterialien/Medikamente_richtig_einnehmen_Techniken.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
          <span className="text-lg font-semibold text-slate-700">
            Broschüre – Medikamente richtig einnehmen (Techniken)
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
      </a>

      <a
        href="/Patientenmaterialien/sichere_Arzneimitteltherapie.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
          <span className="text-lg font-semibold text-slate-700">
            Broschüre – Sichere Arzneimitteltherapie
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
      </a>

      <a
        href="/Patientenmaterialien/Verhalten_bei_akuter_Erkrankung.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition hover:border-emerald-300 hover:bg-emerald-50"
      >
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 shrink-0 text-emerald-600" />
          <span className="text-lg font-semibold text-slate-700">
            Broschüre – Verhalten bei akuter Erkrankung
          </span>
        </div>

        <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-emerald-600" />
      </a>

    </div>

    <p className="mt-5 text-sm leading-5 text-slate-500">
      Die Dokumente werden als PDF in einem neuen Browser-Tab geöffnet.
    </p>
  </div>
</div>
        </div>

        {/* Hint Section */}
        
      </section>
    </main>
  );
}