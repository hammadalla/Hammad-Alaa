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
