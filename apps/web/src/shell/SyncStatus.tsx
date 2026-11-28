import { useOnlineStatus } from './useOnlineStatus';

type SyncStatusProps = { className?: string };

/**
 * Sync status line at the bottom of the sidebar.
 * Milestone 1 has no sync engine yet, so it only reflects connectivity.
 * Milestone 2 swaps this for PowerSync state: "All changes saved" / "Saving…" / offline.
 */
export function SyncStatus({ className = '' }: SyncStatusProps) {
  const online = useOnlineStatus();
  const { text, tone } = online
    ? { text: 'Saved on this device', tone: 'text-muted' }
    : { text: 'Offline, changes will sync later', tone: 'text-warning' };

  return (
    <p role="status" className={`m-0 text-meta ${tone} ${className}`}>
      <span aria-hidden="true">● </span>
      {text}
    </p>
  );
}
