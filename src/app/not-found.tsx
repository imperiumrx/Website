import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="site-shell flex min-h-[60vh] flex-col justify-center py-20">
      <p className="eyebrow">Error / 404</p>
      <h1 className="display mt-5 text-[clamp(3rem,10vw,8rem)]">
        File not found<span className="text-alert">.</span>
      </h1>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
        This page does not exist, or it has been removed. The investigation index is still open.
      </p>
      <Link href="/investigations" className="btn-ghost mt-8 w-fit">
        <ArrowLeft size={14} aria-hidden="true" /> Back to index
      </Link>
    </div>
  );
}
