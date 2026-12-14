import { footer } from '../content';

export function Footer() {
  return (
    <footer className="foot">
      <p className="foot__mark">{footer.mark}</p>
      <p className="foot__made">
        {footer.made} <span aria-hidden="true">♥</span> {footer.madeBy}
      </p>
      <p className="label label--dim">{footer.rights}</p>
      <nav className="foot__links" aria-label="Footer">
        {footer.links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
