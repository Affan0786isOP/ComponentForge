"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { createThemeController, type ThemeController, type ThemeOptions } from '../theme-switcher/theme-controller';
import '../theme-switcher/theme-switcher.css';

type ButtonProps = Omit<ComponentPropsWithoutRef<'button'>,
  'children' | 'type' | 'hidden' | 'aria-label' | 'aria-pressed' | 'title' | 'onClick'>;
export interface ThemeSwitcherProps extends ButtonProps {
  /** Supply the same controller to multiple toggles. Otherwise this toggle owns it. */
  controller?: ThemeController;
  options?: ThemeOptions;
  moonIcon?: ReactNode;
  sunIcon?: ReactNode;
}

export function ThemeSwitcher({ controller, options, moonIcon, sunIcon, className, ...props }: ThemeSwitcherProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const { animate, animateIcon, duration, easing } = options ?? {};
  useEffect(() => {
    if (!ref.current) return;
    const owned = controller ?? createThemeController({ animate, animateIcon, duration, easing });
    const unbind = owned.bindToggle(ref.current);
    return () => { unbind(); if (!controller) owned.destroy(); };
  }, [controller, animate, animateIcon, duration, easing]);
  return (
    <button {...props} ref={ref} type="button" hidden aria-label="Switch to dark theme"
      className={['cf-theme-switcher', className].filter(Boolean).join(' ')}>
      <span data-theme-icon="moon" aria-hidden="true">{moonIcon ??
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.004.803.401Z"/></svg>}
      </span>
      <span data-theme-icon="sun" aria-hidden="true">{sunIcon ??
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>}
      </span>
    </button>
  );
}
