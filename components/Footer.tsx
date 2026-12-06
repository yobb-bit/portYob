export default function Footer() {
  return (
    <footer
      className="border-t border-gray-200 py-8"
      role="contentinfo"
    >
      <div className="container-narrow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-micro text-gray-400 tabular">
        <p>
          designed &amp; built by{" "}
          <strong className="text-ink font-medium">john kent blancaflor</strong>
        </p>
        <p>portyob · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
