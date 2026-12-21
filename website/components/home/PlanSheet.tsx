/** The example one-page AI plan, shown as a sheet of paper. */
export function PlanSheet() {
  return (
    <figure className="relative mx-auto w-full max-w-[30rem] px-3 pb-6 pt-3 sm:px-6">
      <div aria-hidden="true" className="paper-sheet absolute inset-x-6 bottom-2 top-8 rounded-md rotate-[3.5deg] sm:left-12" />
      <div className="paper-sheet relative rounded-md p-7 -rotate-[1.6deg] sm:p-10">
        <div className="flex items-baseline justify-between gap-4 border-b-2 border-[#1b1f2a] pb-3">
          <p className="font-[family-name:var(--font-display)] text-[1.375rem] font-semibold">Your one-page AI plan</p>
          <p className="font-[family-name:var(--font-ui)] text-[length:var(--text-caption)] text-[var(--color-text-faint)]">Example</p>
        </div>
        <p className="mt-4 font-[family-name:var(--font-ui)] text-[length:var(--text-small)] text-[var(--color-text-muted)]">
          Rolling Ledger · food truck bookkeeping
        </p>
        <dl className="font-[family-name:var(--font-ui)]">
          <dt className="mt-6 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">First agent</dt>
          <dd className="mt-1 text-[1.1875rem] font-semibold leading-snug">Invoice chaser, drafts reminders for your OK</dd>
          <dt className="mt-5 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">Tools</dt>
          <dd className="mt-1">Claude · Gmail · Google Sheets</dd>
          <dt className="mt-5 text-[length:var(--text-caption)] font-semibold text-[var(--color-text-faint)]">This week</dt>
          <dd className="mt-1">
            <ol className="list-decimal space-y-1 pl-5 text-[length:var(--text-ui)]">
              <li>Export overdue invoices to one sheet</li>
              <li>Write the reminder rules in plain words</li>
              <li>Run it Monday, check each draft</li>
            </ol>
          </dd>
        </dl>
        <p aria-hidden="true" className="hand-note absolute -right-14 top-[7.25rem] hidden -rotate-[9deg] text-[1.625rem] leading-none xl:block">
          start here
          <svg viewBox="0 0 60 30" className="ml-auto mt-1 block h-6 w-12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M56 4 C 44 20, 26 24, 6 20" />
            <path d="M14 13 L 5 20 L 15 26" />
          </svg>
        </p>
      </div>
      <figcaption className="sr-only">An example of the one-page plan emailed after the call, for the course&apos;s example business.</figcaption>
    </figure>
  );
}
