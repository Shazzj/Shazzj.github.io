import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col justify-center px-5 py-24 md:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <p className="mono-label text-accent-text">404</p>
        <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(38px,8vw,120px)] text-text">
          Nothing here.
        </h1>
        <p className="mt-8 max-w-[46ch] text-[17px] leading-[1.6] text-muted">
          That page doesn&apos;t exist, or it did and the slug moved.
        </p>
        <Link href="/" className="btn mt-10">
          Back home <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
