import type { ReactNode } from "react";

type Props = {
  detail?: string;
  children?: ReactNode;
};

export default function SiteHeader({ detail, children }: Props) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-identity">
          <span className="wordmark">Memory</span>
          {detail && <span className="header-detail">{detail}</span>}
        </div>
        {children && <div className="header-actions">{children}</div>}
      </div>
    </header>
  );
}
