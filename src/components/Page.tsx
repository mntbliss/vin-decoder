import type { JSX, ReactNode } from 'react';
import HelpTip from './HelpTip';
import { pageTitle, panel } from '../styles/ui';

type PageProps = {
  title: string;
  help?: {
    label: string;
    content: ReactNode;
  };
  children: ReactNode;
};

export function Page({ title, help, children }: PageProps): JSX.Element {
  return (
    <article className="grid gap-4">
      <header className="flex items-center gap-2.5">
        <h1 className={pageTitle}>{title}</h1>
        {help ? <HelpTip label={help.label}>{help.content}</HelpTip> : null}
      </header>
      {children}
    </article>
  );
}

type PageSectionProps = {
  children: ReactNode;
  labelledBy?: string;
};

export function PageSection({ children, labelledBy }: PageSectionProps): JSX.Element {
  return (
    <section className={panel} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}
