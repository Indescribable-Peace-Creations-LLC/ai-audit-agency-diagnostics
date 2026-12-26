export function NotFoundPage() {
  return (
    <main id="content" className="page">
      <h1 id="page-title" tabIndex={-1}>
        Page not found
      </h1>
      <p>
        This address is not one of the published pages. Return to the{" "}
        <a href="/">agency overview</a>.
      </p>
    </main>
  );
}
