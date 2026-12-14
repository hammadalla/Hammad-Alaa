import { nav } from '../content';
import { MobileNav } from './MobileNav';
import { logoAlt, logoHeight, logoWidth, logoSrc } from '../theme/active/logo';

export function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar__in">
        <a className="wordmark" href="#home" aria-label="Hammad Alaa, back to top">
          <img src={logoSrc} alt={logoAlt} width={logoWidth} height={logoHeight} />
        </a>
        <nav className="nav" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="cv" href="#contact">
          Let&apos;s Talk
        </a>
        <MobileNav />
      </div>
    </header>
  );
}
