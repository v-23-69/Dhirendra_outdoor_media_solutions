import { QrCode, ShieldCheck } from "lucide-react";

export function QrCompliance() {
  return (
    <section
      id="qr-compliance"
      className="scroll-mt-[6.5rem] border-y border-[var(--border)] bg-[var(--navy)] py-10 text-white sm:scroll-mt-24 sm:py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:gap-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex gap-3.5 sm:max-w-2xl sm:gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-[var(--yellow)] text-[var(--navy)] sm:size-14">
            <QrCode className="size-6 sm:size-7" aria-hidden />
          </div>
          <div className="min-w-0">
            <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--yellow)] sm:text-xs sm:tracking-[0.16em]">
              PCMC QR compliance · 2026
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight sm:text-3xl">
              All our hoardings are PCMC QR code compliant
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              As per Pimpri-Chinchwad Municipal Corporation outdoor advertising
              regulations for 2026, our boards carry the required QR identification.
              You advertise on licensed inventory — reducing risk of sudden removal
              or compliance disputes mid-campaign.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-sm border border-white/20 bg-white/5 px-4 py-4 sm:max-w-xs">
          <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[var(--yellow)]" aria-hidden />
          <p className="text-sm leading-relaxed text-white/85">
            Ask for the site QR / licence reference when you book — we share it with
            your confirmation.
          </p>
        </div>
      </div>
    </section>
  );
}
