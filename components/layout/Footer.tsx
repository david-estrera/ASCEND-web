import { contactDetails, socialLinks } from "@/data/siteContent";

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="container footerGrid">
        <div>
          <h3>Contact</h3>
          <p>{contactDetails.phone}</p>
          <p>{contactDetails.mobile}</p>
          <p>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </p>
          <p>{contactDetails.address}</p>
        </div>

        <div>
          <h3>Social</h3>
          <ul className="socialList">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footerCopyright">
        Copyright © {new Date().getFullYear()} Ascend Clinical Research - All Rights Reserved.
      </p>
    </footer>
  );
}
