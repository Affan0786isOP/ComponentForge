/* Classic blocking head script. Run after optional metadata, before first paint.
   Keep its configuration and fallback semantics aligned with theme-controller.ts. */
(() => {
  const root = document.documentElement;
  const defaultTheme = root.dataset.cfThemeDefault === 'dark' ? 'dark' : 'light';
  let theme = defaultTheme;
  try {
    const stored = localStorage.getItem(root.dataset.cfThemeStorage || 'componentforge-theme');
    if (stored === 'dark' || stored === 'light') theme = stored;
  } catch {
    if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') theme = root.dataset.theme;
  }
  root.dataset.theme = theme;
  const darkClass = root.dataset.cfThemeDarkClass?.trim();
  if (darkClass && !/\s/.test(darkClass)) root.classList.toggle(darkClass, theme === 'dark');
  if (root.dataset.cfThemeChrome !== 'false') {
    const meta = document.querySelector('meta[name="theme-color"]');
    const color = theme === 'dark' ? meta?.dataset.darkColor : meta?.dataset.lightColor;
    if (meta && color) meta.content = color;
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme);
  }
  if (root.dataset.cfThemeFavicon !== 'false') {
    const icon = document.querySelector('link[data-adaptive-favicon]');
    const href = theme === 'dark' ? icon?.dataset.darkIcon : icon?.dataset.lightIcon;
    if (icon && href && icon.getAttribute('href') !== href) icon.setAttribute('href', href);
  }
})();
