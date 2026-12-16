import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeSwitcher } from '../../components/ui/theme-switcher';

function Demo() {
  const [mounted, setMounted] = useState(true);
  return <>
    <header className="cf-glass-navbar" data-navbar-compact="true">
      <strong>ComponentForge · React</strong>
      {mounted && <ThemeSwitcher id="theme-toggle" />}
    </header>
    <main><h1>Make light work.</h1><p>The same controller, mounted with React.</p>
      <button onClick={() => setMounted(value => !value)}>{mounted ? 'Unmount toggle' : 'Mount toggle'}</button>
      <p><a href="./demo.html">Vanilla demo</a></p>
    </main>
  </>;
}
createRoot(document.getElementById('app')!).render(<StrictMode><Demo /></StrictMode>);
