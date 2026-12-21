import '../icons.css';
export function StateIcon({
  state,
}: {
  state: 'loading' | 'success' | 'error';
}) {
  return <i aria-hidden="true" className="cf-state-icon" data-state={state} />;
}
