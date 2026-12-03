import React from 'react';

interface DiscordButtonProps {
  type?: string;
  url?: string;
  emoji?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function DiscordButton({ type = 'secondary', url, emoji, disabled, children }: DiscordButtonProps) {
  const className = `discord-button discord-button-${type}${disabled ? ' disabled' : ''}`;
  const content = (
    <>
      {emoji && (
        <span className="discord-button-emoji">
          <img src={emoji} alt="" />
        </span>
      )}
      <span>{children}</span>
      {url && (
        <span className="discord-button-link-icon" aria-hidden="true">
          <svg role="img" xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24">
            <path fill="currentColor" d="M15 2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0V4.41l-4.3 4.3a1 1 0 1 1-1.4-1.42L19.58 3H16a1 1 0 0 1-1-1Z" />
            <path fill="currentColor" d="M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-6a1 1 0 1 0-2 0v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6a1 1 0 1 0 0-2H5Z" />
          </svg>
        </span>
      )}
    </>
  );

  if (url && !disabled) {
    return <a href={url} target="_blank" rel="noreferrer" className={className}>{content}</a>;
  }

  return <span className={className} aria-disabled={disabled || undefined}>{content}</span>;
}

export default DiscordButton;
