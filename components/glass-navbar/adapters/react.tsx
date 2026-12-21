'use client';
import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { attachGlassNavbar } from '../glass-navbar';
import '../glass-navbar.css';
export function GlassNavbar({
  compact,
  className = '',
  ...props
}: ComponentPropsWithoutRef<'header'> & { compact: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => attachGlassNavbar(ref.current!), []);
  return (
    <header
      {...props}
      ref={ref}
      className={'cf-glass-navbar ' + className}
      data-navbar-compact={String(compact)}
    />
  );
}
