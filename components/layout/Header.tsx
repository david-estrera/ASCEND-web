import Image from "next/image";
import Link from "next/link";
import { navLinks, trialRegistrationLink } from "@/data/siteContent";

export default function Header() {
  return (
    <header className="siteHeader">
      <div className="container headerInner">
        <Link href="/" className="brand" aria-label="Ascend Clinical Research home">
          <Image
            src="/logo.png"
            alt="Ascend Clinical Research logo"
            width={1587}
            height={1838}
            priority
            style={{ width: "auto", height: "56px", objectFit: "contain" }}
          />
        </Link>

        <nav aria-label="Primary">
          <ul className="navList">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <a className="buttonPrimary" href={trialRegistrationLink} target="_blank" rel="noreferrer">
          Join a Trial
        </a>
      </div>
    </header>
  );
}
