import Link from "next/link";
import { BRAND } from "@/lib/brand";

export const metadata = { title: "Thanks" };

export default function Page() {
  return (
    <>
      <section className="band-dark">
        <div className="wrap narrow">
          <h1>Thanks, I got it.</h1>
          <p className="lead" style={{ marginTop: 16 }}>
            I read everything that comes in myself and will reply soon. If you have not booked a
            call yet, you can pick a time now.
          </p>
          <div className="btn-row" style={{ marginTop: 24 }}>
            <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
              {BRAND.callLabel}
            </a>
            <Link href="/guided-path" className="btn btn-ghost-light btn-lg">
              How Guided Path works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
