import type { PropsWithChildren } from 'react';
import { NavLink } from 'react-router-dom';
import { container, cx } from '../styles/ui';

const navLink = ({ isActive }: { isActive: boolean }) =>
  cx(
    'rounded-full px-3 py-1.5 text-sm text-muted no-underline transition-colors',
    'hover:text-ink',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
    isActive && 'bg-wash text-ink',
  );

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b border-line/70 bg-page/70 backdrop-blur-md">
        <div className={cx(container, 'flex flex-wrap items-center justify-between gap-3 py-3')}>
          <NavLink to="/" className="text-lg font-semibold text-ink no-underline">
            VIN Decoder
          </NavLink>
          <nav className="flex gap-1" aria-label="Primary">
            <NavLink to="/" end className={navLink}>
              Decode
            </NavLink>
            <NavLink to="/variables" className={navLink}>
              Variables
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="flex-1 py-8 pb-14 sm:py-10">
        <div className={container}>{children}</div>
      </main>
      <footer className="border-t border-line/70 py-4 text-sm text-muted">
        <div className={container}>
          <p className="m-0">
            Data from the{' '}
            <a href="https://vpic.nhtsa.dot.gov/api/" target="_blank" rel="noopener noreferrer">
              NHTSA vPIC API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
