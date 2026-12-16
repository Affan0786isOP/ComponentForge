import type { Theme } from './theme-controller';

/** The host owns the icon assets; only the opted-in link is updated. */
export function syncAdaptiveFavicon(doc: Document, theme: Theme): void {
  const icon = doc.querySelector<HTMLLinkElement>('link[data-adaptive-favicon]');
  const href = theme === 'dark' ? icon?.dataset.darkIcon : icon?.dataset.lightIcon;
  if (icon && href && icon.getAttribute('href') !== href) icon.setAttribute('href', href);
}
