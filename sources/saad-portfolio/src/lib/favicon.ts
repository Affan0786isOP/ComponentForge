/** Follow the selected site theme, never OS appearance. */
export function syncFavicon(dark: boolean): void {
  const icon = document.querySelector<HTMLLinkElement>('[data-adaptive-favicon]');
  const href = dark ? icon?.dataset.darkIcon : icon?.dataset.lightIcon;
  if (icon && href && icon.getAttribute('href') !== href) icon.setAttribute('href', href);
}
