import Image from "next/image";
import Link from "next/link";
import { industries } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="wrap footer-main">
        <div>
          <Link href="/" className="logo" aria-label="UV Consultants, home">
            <Image src="/brand/uv-logo-light.svg" alt="" width={256} height={42} unoptimized />
          </Link>
          <p className="footer-tag">{site.tagline}</p>
          <p className="footer-about">A technology consulting and engineering partner based in {site.location}, working with Indian and international businesses.</p>
        </div>
        <nav aria-label="Services">
          <h2><Link href="/services">Services</Link></h2>
          <ul>
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}
            <li><Link href="/engagement-models">Engagement models</Link></li>
          </ul>
        </nav>
        <nav aria-label="Industries">
          <h2><Link href="/industries">Industries</Link></h2>
          <ul>{industries.map((i) => <li key={i.id}><Link href={`/industries#${i.id}`}>{i.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/insights">Insights</Link></li>
            <li><Link href="/careers">Careers</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li>
              {site.linkedin
                ? <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
                : <span className="footer-off">LinkedIn (coming soon)</span>}
            </li>
          </ul>
        </nav>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <ul>
          <li><Link href="/privacy">Privacy Policy</Link></li>
          <li><Link href="/terms">Terms &amp; Conditions</Link></li>
        </ul>
      </div>
    </footer>
  );
}
