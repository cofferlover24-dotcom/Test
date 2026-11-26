import React, { useEffect } from 'react';
import { ChevronDown, Lock, X } from 'lucide-react';

export interface OrnamentalFrameProps {
  children: React.ReactNode;
  variant?: 'standard' | 'highlighted' | 'jade' | 'compact';
  className?: string;
  as?: 'section' | 'div' | 'article';
  onClick?: () => void;
  selected?: boolean;
}

/**
 * Floating ink-wash content area using subtle negative space and translucent
 * washes rather than heavy blocky borders.
 */
export function OrnamentalFrame({
  children,
  variant = 'standard',
  className = '',
  as: Component = 'div',
  onClick,
  selected = false,
}: OrnamentalFrameProps) {
  const paddingClass = variant === 'compact' ? 'p-4' : 'p-5 md:p-6';
  const surfaceBg =
    variant === 'highlighted'
      ? 'bg-[var(--dao-surface)]/55 backdrop-blur-[2px]'
      : variant === 'jade'
        ? 'bg-[var(--dao-accent-primary-soft)]/35'
        : 'bg-[var(--dao-surface)]/35';

  const ringClass = selected
    ? 'ring-1 ring-[var(--dao-accent-secondary)]/60'
    : 'ring-1 ring-[var(--dao-border)]/45';

  return (
    <Component
      onClick={onClick}
      className={`relative rounded-[8px] ${surfaceBg} ${ringClass} ${paddingClass} transition-colors duration-150 ${className}`}
    >
      {children}
    </Component>
  );
}

export interface SectionHeaderProps {
  title: string;
  hanzi?: string;
  subtitle?: string;
  indexLabel?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  title,
  hanzi,
  subtitle,
  indexLabel,
  rightSlot,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`pb-3.5 mb-5 border-b border-[var(--dao-border)]/50 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          {indexLabel && (
            <div className="text-xs font-medium tracking-wider text-[var(--dao-accent-secondary)] mb-1">
              {indexLabel}
            </div>
          )}
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <h2 className="font-display text-xl md:text-2xl font-semibold text-[var(--dao-text-primary)]">
              {title}
            </h2>
            {hanzi && (
              <span className="font-hanzi text-xs text-[var(--dao-text-muted)]">
                {hanzi}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-[var(--dao-text-secondary)] mt-1 leading-relaxed max-w-3xl">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}

export interface DaoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'subtle' | 'danger' | 'locked';
  size?: 'sm' | 'md';
  selected?: boolean;
}

export function DaoButton({
  variant = 'secondary',
  size = 'md',
  selected = false,
  disabled,
  className = '',
  children,
  ...props
}: DaoButtonProps) {
  const isLocked = variant === 'locked';
  const isDisabled = disabled || isLocked;

  const sizeClass = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm';

  let variantClass =
    'bg-[var(--dao-surface)]/75 text-[var(--dao-text-primary)] border-[var(--dao-border)]/70 hover:bg-[var(--dao-surface-hover)]/85';

  if (variant === 'primary') {
    variantClass =
      'bg-[var(--dao-accent-primary)] text-[#F6F4EC] border-transparent hover:brightness-110';
  } else if (variant === 'subtle') {
    variantClass =
      'bg-transparent text-[var(--dao-text-secondary)] border-transparent hover:bg-[var(--dao-surface)]/60 hover:text-[var(--dao-text-primary)]';
  } else if (variant === 'danger') {
    variantClass =
      'bg-[var(--dao-danger)]/15 text-[#F2B8B3] border-[var(--dao-danger)]/45 hover:bg-[var(--dao-danger)]/25';
  } else if (isLocked) {
    variantClass =
      'bg-[var(--dao-disabled-bg)]/60 text-[var(--dao-disabled-text)] border-transparent cursor-not-allowed';
  }

  if (selected && !isDisabled) {
    variantClass =
      'bg-[var(--dao-accent-secondary-soft)] text-[var(--dao-text-primary)] border-[var(--dao-accent-secondary)]/60';
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-2 rounded-[6px] border font-medium whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${sizeClass} ${variantClass} ${className}`}
      {...props}
    >
      {isLocked && <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
}

export interface QiProgressBarProps {
  label: string;
  value: number;
  max: number;
  unit?: string;
  tone?: 'jade' | 'bronze' | 'warning' | 'danger' | 'info';
  thresholdMarkers?: number[]; // percentage 0-100
  statusText?: string;
}

export function QiProgressBar({
  label,
  value,
  max,
  unit = '',
  tone = 'jade',
  thresholdMarkers = [],
  statusText,
}: QiProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;

  const fillColor =
    tone === 'bronze'
      ? 'var(--dao-accent-secondary)'
      : tone === 'warning'
        ? 'var(--dao-warning)'
        : tone === 'danger'
          ? 'var(--dao-danger)'
          : tone === 'info'
            ? 'var(--dao-info)'
            : 'var(--dao-accent-primary)';

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
          <span className="font-medium text-[var(--dao-text-primary)]">{label}</span>
          {statusText && (
            <span className="text-[11px] text-[var(--dao-text-muted)]">
              · {statusText}
            </span>
          )}
        </div>
        <span className="font-data text-[var(--dao-text-secondary)] shrink-0">
          {Math.round(value)} / {Math.round(max)}
          {unit ? ` ${unit}` : ''} ({Math.round(pct)}%)
        </span>
      </div>
      <div className="relative h-[4px] w-full rounded-full bg-[var(--dao-surface)]/80 overflow-hidden">
        <div
          className="h-full rounded-full transition-[width] duration-200 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: fillColor,
          }}
        />
        {thresholdMarkers.map((marker) => (
          <span
            key={marker}
            aria-hidden="true"
            className="absolute top-0 bottom-0 w-px bg-[var(--dao-text-primary)]/45"
            style={{ left: `${marker}%` }}
          />
        ))}
      </div>
    </div>
  );
}

export interface AccordionItemProps {
  title: string;
  meta?: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export function AccordionItem({
  title,
  meta,
  open,
  onToggle,
  children,
}: AccordionItemProps) {
  return (
    <div className="border-b border-[var(--dao-border)]/50 overflow-hidden">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-2 py-3 text-left hover:bg-[var(--dao-surface)]/40 transition-colors duration-150 rounded-[4px]"
      >
        <div className="flex items-baseline gap-2.5 min-w-0">
          <span className="text-sm font-medium text-[var(--dao-text-primary)] truncate">
            {title}
          </span>
          {meta && (
            <span className="text-xs text-[var(--dao-text-muted)] shrink-0">
              {meta}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-4 h-4 text-[var(--dao-text-secondary)] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="px-2 pb-4 pt-1 text-sm text-[var(--dao-text-secondary)]">
          {children}
        </div>
      )}
    </div>
  );
}

export function SealLabel({
  tone = 'neutral',
  children,
}: {
  tone?: 'neutral' | 'jade' | 'bronze' | 'warning' | 'danger';
  children: React.ReactNode;
}) {
  const styles =
    tone === 'jade'
      ? 'text-[var(--dao-success)] bg-[var(--dao-accent-primary-soft)]/70'
      : tone === 'bronze'
        ? 'text-[var(--dao-accent-secondary)] bg-[var(--dao-accent-secondary-soft)]/70'
        : tone === 'warning'
          ? 'text-[var(--dao-warning)] bg-[var(--dao-warning)]/12'
          : tone === 'danger'
            ? 'text-[#E78B84] bg-[var(--dao-danger)]/18'
            : 'text-[var(--dao-text-secondary)] bg-[var(--dao-surface)]/70';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium rounded-[4px] whitespace-nowrap shrink-0 ${styles}`}
    >
      {children}
    </span>
  );
}

export interface DaoDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function DaoDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: DaoDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-[10px] border border-[var(--dao-border)]/70 bg-[var(--dao-bg-secondary)]/95 backdrop-blur-md shadow-2xl overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[var(--dao-border)]/50">
          <div>
            <h3 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-[var(--dao-text-secondary)] mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="p-1.5 rounded-[4px] text-[var(--dao-text-secondary)] hover:text-[var(--dao-text-primary)] hover:bg-[var(--dao-surface)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto text-sm text-[var(--dao-text-secondary)] space-y-4">
          {children}
        </div>
        {footer && (
          <div className="px-6 py-3.5 border-t border-[var(--dao-border)]/50 flex items-center justify-end gap-2.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export interface DaoHoverTipRow {
  label: string;
  value: string;
  tone?: 'default' | 'primary' | 'secondary' | 'warning';
}

export interface DaoHoverTipProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  description?: string;
  rows?: DaoHoverTipRow[];
  align?: 'left' | 'center' | 'right';
  placement?: 'top' | 'bottom';
  block?: boolean;
  className?: string;
}

export function DaoHoverTip({
  children,
  title,
  subtitle,
  description,
  rows,
  align = 'center',
  placement = 'top',
  block = false,
  className = '',
}: DaoHoverTipProps) {
  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const placementClass =
    placement === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2';

  const hasContent = Boolean(title || subtitle || description || (rows && rows.length > 0));

  return (
    <div
      className={`group/tip relative ${block ? 'block w-full' : 'inline-flex items-center'} ${className}`}
    >
      {children}
      {hasContent && (
        <div
          role="tooltip"
          className={`pointer-events-none invisible opacity-0 scale-[0.97] group-hover/tip:visible group-hover/tip:opacity-100 group-hover/tip:scale-100 group-focus-within/tip:visible group-focus-within/tip:opacity-100 group-focus-within/tip:scale-100 transition-all duration-150 absolute ${placementClass} ${alignClass} z-40 w-72 max-w-[85vw] rounded-[8px] border border-[var(--dao-border-strong)]/70 bg-[#0B1210]/95 backdrop-blur-md px-3.5 py-2.5 text-left shadow-2xl space-y-1.5 [contain:layout]`}
        >
          {(title || subtitle) && (
            <div className="flex items-baseline justify-between gap-2">
              {title && (
                <span className="text-xs font-medium text-[var(--dao-text-primary)] truncate">
                  {title}
                </span>
              )}
              {subtitle && (
                <span className="font-data text-[10px] text-[var(--dao-accent-secondary)] shrink-0">
                  {subtitle}
                </span>
              )}
            </div>
          )}
          {description && (
            <p className="text-[11px] leading-snug text-[var(--dao-text-secondary)]">
              {description}
            </p>
          )}
          {rows && rows.length > 0 && (
            <div className="space-y-1 pt-1 border-t border-[var(--dao-border)]/45">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 text-[11px]"
                >
                  <span className="text-[var(--dao-text-muted)] shrink-0">{row.label}</span>
                  <span
                    className={`font-data truncate text-right ${
                      row.tone === 'primary'
                        ? 'text-[var(--dao-accent-primary)]'
                        : row.tone === 'secondary'
                          ? 'text-[var(--dao-accent-secondary)]'
                          : row.tone === 'warning'
                            ? 'text-[#E78B84]'
                            : 'text-[var(--dao-text-primary)]'
                    }`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
