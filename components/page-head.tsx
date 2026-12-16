import type { ReactNode } from "react";

type PageHeadProps = {
  title: string;
  children?: ReactNode;
};

/** Title block at the top of every inner page. */
export default function PageHead({ title, children }: PageHeadProps) {
  return (
    <div className="page-head wrap">
      <h1>{title}</h1>
      {children && <div className="page-intro">{children}</div>}
    </div>
  );
}
