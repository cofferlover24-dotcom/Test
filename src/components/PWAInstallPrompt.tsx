import React, { useState } from 'react';
import { Download, Smartphone, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { DaoButton, DaoDialog } from './DaoPrimitives';

export const PWAInstallButton: React.FC<{ variant?: 'header' | 'settings' }> = ({
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'settings') {
      return (
        <span className="text-xs text-[var(--dao-accent-primary)]">
          Installed (Standalone)
        </span>
      );
    }
    return null;
  }

  if (isInstallable) {
    return (
      <DaoButton
        size="sm"
        variant="secondary"
        onClick={() => {
          void install();
        }}
        aria-label="Install DAO App"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span className={variant === 'header' ? 'hidden sm:inline' : ''}>Install App</span>
      </DaoButton>
    );
  }

  if (isIOS) {
    return (
      <>
        <DaoButton
          size="sm"
          variant="subtle"
          onClick={() => setShowIOSGuide(true)}
          aria-label="Install DAO on iOS"
        >
          <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
          <span className={variant === 'header' ? 'hidden sm:inline' : ''}>Install App</span>
        </DaoButton>

        <DaoDialog
          open={showIOSGuide}
          onClose={() => setShowIOSGuide(false)}
          title="Install DAO on iPhone / iPad"
          subtitle="Add this cultivation sanctuary to your home screen for full-screen offline access."
          footer={
            <DaoButton variant="primary" size="sm" onClick={() => setShowIOSGuide(false)}>
              Done
            </DaoButton>
          }
        >
          <ol className="list-decimal pl-5 space-y-2 text-xs text-[var(--dao-text-secondary)]">
            <li>
              Tap the <strong className="text-[var(--dao-text-primary)]">Share</strong> button in
              Safari&apos;s browser toolbar.
            </li>
            <li>
              Scroll down and tap{' '}
              <strong className="text-[var(--dao-text-primary)]">Add to Home Screen</strong>.
            </li>
            <li>
              Confirm <strong className="text-[var(--dao-text-primary)]">DAO</strong> to launch in
              standalone mode.
            </li>
          </ol>
        </DaoDialog>
      </>
    );
  }

  if (variant === 'settings') {
    return (
      <span className="text-xs text-[var(--dao-text-muted)]">
        Offline cache enabled · Use browser menu &ldquo;Install DAO&rdquo; when available.
      </span>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="pwa-offline-indicator"
      className="fixed bottom-16 lg:bottom-4 left-4 z-50 flex items-center gap-2 rounded-[6px] bg-[var(--dao-bg-secondary)]/95 ring-1 ring-[var(--dao-warning)]/50 px-3 py-1.5 text-xs font-medium text-[var(--dao-warning)] shadow-lg backdrop-blur-md"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>Offline Seclusion — Saved Qi &amp; cached assets active</span>
    </div>
  );
};
