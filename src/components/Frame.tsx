import type { ReactNode } from 'react';

/** A CSS browser window: hairline chrome with three dots, then the capture. */
export function BrowserFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="frame frame--browser">
      <div className="frame__chrome" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>{label}</em>
      </div>
      <div className="frame__screen">{children}</div>
    </div>
  );
}

/** A CSS laptop: a lid with a thin bezel and a base wider than the lid. */
export function LaptopFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="frame frame--laptop">
      <div className="frame__lid">
        <div className="frame__screen">{children}</div>
      </div>
      <div className="frame__base" aria-hidden="true">
        <span />
      </div>
      <p className="frame__caption label label--dim">{label}</p>
    </div>
  );
}

/** A CSS phone: rounded shell, notch, then the capture. */
export function PhoneFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="frame frame--phone">
      <div className="frame__shell">
        <span className="frame__notch" aria-hidden="true" />
        <div className="frame__screen">{children}</div>
      </div>
      <p className="frame__caption label label--dim">{label}</p>
    </div>
  );
}
