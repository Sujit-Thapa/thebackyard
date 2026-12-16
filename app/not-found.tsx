import Link from "next/link";
import PageHead from "../components/page-head";

export default function NotFound() {
  return (
    <main>
      <PageHead title="Page not found">
        <p>
          That page doesn&apos;t exist, or it moved when we last changed the menu. Try the{" "}
          <Link href="/">home page</Link>, the <Link href="/menu">menu</Link> or{" "}
          <Link href="/book">book a table</Link>.
        </p>
      </PageHead>
      <div className="page-section" />
    </main>
  );
}
