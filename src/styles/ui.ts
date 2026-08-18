export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const container = 'mx-auto w-[min(calc(100%-2rem),68rem)]';

export const panel =
  'overflow-hidden rounded-2xl border border-line/80 bg-paper/80 p-4 shadow-card backdrop-blur-sm sm:p-5';

export const heading = 'm-0 font-sans font-semibold tracking-tight text-ink';

export const pageTitle = `${heading} text-[clamp(1.6rem,4vw,2.2rem)]`;

export const muted = 'text-muted';

export const fieldLabel = 'mb-2 block text-sm font-medium text-muted';

export const textInput =
  'w-full min-w-0 rounded-xl border px-4 py-3 text-ink outline-none transition-colors placeholder:text-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

export const textInputIdle = 'border-line bg-wash focus-visible:outline-accent';
