interface RedirectNoticeProps {
  /** Where the old page now lives, e.g. "/#portfolio". */
  to: string;
  /** What lives there, e.g. "portfolio". */
  what: string;
}

/**
 * Stands in for a page that moved into the home page. Static export has no server redirects, so the
 * browser is sent on by a meta refresh, with a plain link for anything that ignores it.
 */
export default function RedirectNotice({ to, what }: RedirectNoticeProps) {
  return (
    <main className="mx-auto max-w-xl px-5 py-24">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <p>
        {`The ${what} now lives on the `}
        <a className="text-accent font-medium" href={to}>
          {'home page'}
        </a>
        {'.'}
      </p>
    </main>
  );
}
