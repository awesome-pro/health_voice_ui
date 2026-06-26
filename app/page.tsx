import TranscriptionConsole from "./components/TranscriptionConsole";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8">
        <div className="flex items-center gap-3">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-clinical-accent text-white shadow-sm"
            aria-hidden="true"
          >
            {/* Simple waveform glyph */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M3 12h2M7 8v8M11 4v16M15 7v10M19 10v4M21 12h0" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              HealthVoice
            </h1>
            <p className="text-sm text-slate-500">
              Transcription · speaker ID · entities · SOAP · safety checks · FHIR — Phase 6
            </p>
          </div>
        </div>
      </header>

      <TranscriptionConsole />

      <footer className="mt-10 border-t border-clinical-border pt-4 text-center text-xs text-slate-400">
        Prototype — synthetic data only. Models run locally (on-device ASR).
      </footer>
    </main>
  );
}
