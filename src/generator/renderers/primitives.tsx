import React from 'react';

type ChildrenProps = {
  children?: React.ReactNode;
};

type SlotProps = {
  slot?: string;
};

function timestampLabel(timestamp: string | number | Date) {
  const date = timestamp instanceof Date ? timestamp : new Date(timestamp);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export function DiscordMessages({ children, style }: ChildrenProps & { style?: React.CSSProperties }) {
  return (
    <main className="discord-messages" style={style}>
      {children}
    </main>
  );
}

export function DiscordHeader({
  guild,
  channel,
  icon,
  children,
}: ChildrenProps & { guild: string; channel: string; icon?: string }) {
  return (
    <header className="discord-header">
      <div className="discord-header-top">
        {icon ? (
          <img className="discord-header-icon" src={icon} alt="" />
        ) : (
          <span className="discord-header-icon-fallback">{guild === 'Direct Messages' ? '✉' : '#'}</span>
        )}
        <div className="discord-header-names">
          <span className="discord-header-guild">{guild}</span>
          <span className="discord-header-channel">{channel}</span>
        </div>
      </div>
      <div className="discord-header-topic">{children}</div>
    </header>
  );
}

export function DiscordMessage({
  id,
  timestamp,
  edited,
  server,
  highlight,
  profile,
  author,
  avatar,
  roleColor,
  bot,
  verified,
  roleName,
  roleIcon,
  children,
}: ChildrenProps & {
  id: string;
  timestamp: string;
  edited?: boolean;
  server?: boolean;
  highlight?: boolean;
  profile: string;
  author?: string;
  avatar?: string;
  roleColor?: string;
  bot?: boolean;
  verified?: boolean;
  roleName?: string;
  roleIcon?: string;
}) {
  return (
    <article
      id={id}
      className={`discord-message${highlight ? ' discord-message-highlight' : ''}${server ? ' discord-message-server' : ''}`}
      data-profile={profile}
    >
      <div className="discord-message-avatar">
        {avatar ? <img src={avatar} alt="" loading="lazy" /> : <span>{(author ?? profile).slice(0, 1)}</span>}
      </div>
      <div className="discord-message-main">
        <div className="discord-message-header">
          <span className="discord-message-author" style={roleColor ? { color: roleColor } : undefined}>
            {author ?? profile}
          </span>
          {bot && <span className="discord-badge discord-badge-bot">BOT</span>}
          {verified && (
            <span className="discord-badge discord-badge-verified" aria-label="Verified">
              ✓
            </span>
          )}
          {roleName && (
            <span className="discord-role-badge">
              {roleIcon && <img src={roleIcon} alt="" loading="lazy" />}
              {roleName}
            </span>
          )}
          <time className="discord-message-timestamp" dateTime={timestamp} title={timestamp}>
            {timestampLabel(timestamp)}
          </time>
          {edited && <span className="discord-message-edited">(edited)</span>}
        </div>
        <div className="discord-message-content">{children}</div>
      </div>
    </article>
  );
}

export function DiscordCommand({ command }: { command: string; profile: string } & SlotProps) {
  return (
    <span className="discord-command">
      <span className="discord-command-prefix">/</span>
      {command.replace(/^\//, '')}
    </span>
  );
}

export function DiscordAttachments({ children, slot }: ChildrenProps & SlotProps) {
  return <div className={`discord-attachments${slot ? ` discord-attachments-${slot}` : ''}`}>{children}</div>;
}

export function DiscordAttachment({
  type,
  size,
  url,
  alt,
  width,
  height,
}: {
  type: 'audio' | 'video' | 'image' | 'file';
  size?: string;
  url: string;
  alt?: string;
  width?: number;
  height?: number;
} & SlotProps) {
  const name = alt || url.split('/').pop()?.split('?')[0] || 'Attachment';

  if (type === 'image') {
    return (
      <a className="discord-attachment discord-attachment-image" href={url} target="_blank" rel="noreferrer">
        <img src={url} alt={name} width={width} height={height} loading="lazy" />
      </a>
    );
  }

  if (type === 'video') {
    return (
      <div className="discord-attachment discord-attachment-video">
        <video src={url} controls preload="metadata" aria-label={name} />
        <span>{name}</span>
      </div>
    );
  }

  if (type === 'audio') {
    return (
      <div className="discord-attachment discord-attachment-audio">
        <audio src={url} controls preload="metadata" />
        <span>{name}</span>
      </div>
    );
  }

  return (
    <a className="discord-attachment discord-attachment-file" href={url} target="_blank" rel="noreferrer">
      <span className="discord-file-icon" aria-hidden="true">
        ↧
      </span>
      <span className="discord-file-details">
        <strong>{name}</strong>
        {size && <small>{size}</small>}
      </span>
      <span className="discord-file-download" aria-hidden="true">
        ↓
      </span>
    </a>
  );
}

export function DiscordReaction({ name, emoji, count }: { name: string; emoji: string; count: number }) {
  return (
    <span className="discord-reaction" title={name}>
      <img src={emoji} alt={name} loading="lazy" />
      <span>{count}</span>
    </span>
  );
}

export function DiscordReactions({ children }: ChildrenProps & SlotProps) {
  return <div className="discord-reactions">{children}</div>;
}

export function DiscordThread({ name, cta, children }: ChildrenProps & { name: string; cta: string } & SlotProps) {
  return (
    <section className="discord-thread">
      <div className="discord-thread-heading">
        <strong>{name}</strong>
        <span>{cta}</span>
      </div>
      <div className="discord-thread-preview">{children}</div>
    </section>
  );
}

export function DiscordThreadMessage({
  author,
  avatar,
  children,
}: ChildrenProps & { profile: string; author?: string; avatar?: string }) {
  return (
    <div className="discord-thread-message">
      {avatar && <img src={avatar} alt="" loading="lazy" />}
      <span className="discord-thread-author">{author ?? 'Thread reply'}</span>
      <span>{children}</span>
    </div>
  );
}

export function DiscordSystemMessage({
  type,
  id,
  children,
}: ChildrenProps & { type: 'join' | 'pin' | 'boost' | 'thread'; id?: string }) {
  return (
    <div id={id} className={`discord-system-message discord-system-message-${type}`}>
      {children}
    </div>
  );
}

export function DiscordReply({
  children,
  edited,
  attachment,
  author,
  avatar,
  roleColor,
  bot,
  verified,
  op,
  server,
  command,
}: ChildrenProps &
  SlotProps & {
    edited?: boolean;
    attachment?: boolean;
    author?: string;
    avatar?: string;
    roleColor?: string;
    bot?: boolean;
    verified?: boolean;
    op?: boolean;
    server?: boolean;
    command?: boolean;
  }) {
  return (
    <div className="discord-reply">
      <span className="discord-reply-connector" aria-hidden="true" />
      {avatar && <img className="discord-reply-avatar" src={avatar} alt="" loading="lazy" />}
      <div className="discord-reply-body">
        <div className="discord-reply-author" style={roleColor ? { color: roleColor } : undefined}>
          {author ?? 'Message'}
          {bot && <span className="discord-badge discord-badge-bot">BOT</span>}
          {verified && (
            <span className="discord-badge discord-badge-verified" aria-label="Verified">
              ✓
            </span>
          )}
          {op && <span className="discord-badge">OP</span>}
          {server && <span className="discord-badge">SERVER</span>}
          {command && <span className="discord-badge">APP</span>}
        </div>
        <div className="discord-reply-content">
          {children}
          {attachment && <span className="discord-reply-attachment"> · attachment</span>}
          {edited && <span className="discord-message-edited"> (edited)</span>}
        </div>
      </div>
    </div>
  );
}

export function DiscordEmbed({
  children,
  embedTitle,
  authorImage,
  authorName,
  authorUrl,
  color,
  image,
  thumbnail,
  url,
}: ChildrenProps &
  SlotProps & {
    embedTitle?: string;
    authorImage?: string;
    authorName?: string;
    authorUrl?: string;
    color?: string;
    image?: string;
    thumbnail?: string;
    url?: string;
  }) {
  const title = embedTitle ? url ? <a href={url}>{embedTitle}</a> : embedTitle : null;
  return (
    <article className="discord-embed" style={color ? { borderLeftColor: color } : undefined}>
      {(authorName || authorImage) && (
        <div className="discord-embed-author">
          {authorImage && <img src={authorImage} alt="" loading="lazy" />}
          {authorUrl ? <a href={authorUrl}>{authorName}</a> : authorName}
        </div>
      )}
      {title && <h3 className="discord-embed-title">{title}</h3>}
      {thumbnail && <img className="discord-embed-thumbnail" src={thumbnail} alt="" loading="lazy" />}
      <div className="discord-embed-content">{children}</div>
      {image && <img className="discord-embed-image" src={image} alt="" loading="lazy" />}
    </article>
  );
}

export function DiscordEmbedDescription({ children }: ChildrenProps & SlotProps) {
  return <div className="discord-embed-description">{children}</div>;
}

export function DiscordEmbedFields({ children }: ChildrenProps & SlotProps) {
  return <div className="discord-embed-fields">{children}</div>;
}

export function DiscordEmbedField({
  children,
  fieldTitle,
  inline,
}: ChildrenProps & { fieldTitle: string; inline?: boolean; inlineIndex?: number }) {
  return (
    <div className={`discord-embed-field${inline ? ' discord-embed-field-inline' : ''}`}>
      <strong>{fieldTitle}</strong>
      <div>{children}</div>
    </div>
  );
}

export function DiscordEmbedFooter({
  children,
  footerImage,
  timestamp,
}: ChildrenProps & SlotProps & { footerImage?: string; timestamp?: string }) {
  return (
    <div className="discord-embed-footer">
      {footerImage && <img src={footerImage} alt="" loading="lazy" />}
      <span>{children}</span>
      {timestamp && <time dateTime={timestamp}> · {timestampLabel(timestamp)}</time>}
    </div>
  );
}

export function DiscordActionRow({ children }: ChildrenProps) {
  return <div className="discord-action-row discord-action-row-wrap">{children}</div>;
}

export function DiscordSpoiler({ children }: ChildrenProps & SlotProps) {
  return (
    <span
      className="discord-spoiler"
      role="button"
      tabIndex={0}
      aria-label="Spoiler, click to reveal"
      aria-expanded="false"
    >
      {children}
    </span>
  );
}

export function DiscordBold({ children }: ChildrenProps) {
  return <strong>{children}</strong>;
}

export function DiscordItalic({ children }: ChildrenProps) {
  return <em>{children}</em>;
}

export function DiscordUnderlined({ children }: ChildrenProps) {
  return <u>{children}</u>;
}

export function DiscordInlineCode({ children }: ChildrenProps) {
  return <code className="discord-inline-code">{children}</code>;
}

export function DiscordCodeBlock({ language, code }: { language?: string; code: string }) {
  return (
    <pre className="discord-code-block">
      <code data-language={language || undefined}>{code}</code>
    </pre>
  );
}

export function DiscordQuote({ children }: ChildrenProps) {
  return <blockquote className="discord-quote">{children}</blockquote>;
}

export function DiscordMention({
  children,
  type,
  color,
  highlight,
}: ChildrenProps & { type: string; color?: string; highlight?: boolean }) {
  return (
    <span
      className={`discord-mention discord-mention-${type}${highlight ? ' discord-mention-highlight' : ''}`}
      style={color ? { color } : undefined}
    >
      {children}
    </span>
  );
}

export function DiscordCustomEmoji({
  name,
  url,
  embedEmoji,
  largeEmoji,
}: {
  name?: string | null;
  url: string;
  embedEmoji?: boolean;
  largeEmoji?: boolean;
}) {
  return (
    <img
      className={`discord-custom-emoji${embedEmoji ? ' discord-custom-emoji-embed' : ''}${largeEmoji ? ' discord-custom-emoji-large' : ''}`}
      src={url}
      alt={name ?? 'emoji'}
      title={name ?? undefined}
      loading="lazy"
    />
  );
}

export function DiscordTime({ timestamp, format }: { timestamp: number; format?: string }) {
  const date = new Date(timestamp);
  const iso = Number.isNaN(date.getTime()) ? undefined : date.toISOString();
  let label = '';
  if (iso) {
    const relativeTime = () => {
      const seconds = Math.round((date.getTime() - Date.now()) / 1000);
      const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
        ['year', 60 * 60 * 24 * 365],
        ['month', 60 * 60 * 24 * 30],
        ['day', 60 * 60 * 24],
        ['hour', 60 * 60],
        ['minute', 60],
        ['second', 1],
      ];
      const [unit, secondsPerUnit] = units.find(([, unitSeconds]) => Math.abs(seconds) >= unitSeconds) ?? units[5];
      return new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' }).format(
        Math.round(seconds / secondsPerUnit),
        unit
      );
    };

    switch (format) {
      case 't':
        label = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        break;
      case 'T':
        label = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
        break;
      case 'd':
        label = date.toLocaleDateString();
        break;
      case 'D':
        label = date.toLocaleDateString([], { year: 'numeric', month: 'long', day: 'numeric' });
        break;
      case 'F':
        label = date.toLocaleString([], { dateStyle: 'full', timeStyle: 'short' });
        break;
      case 'R':
        label = relativeTime();
        break;
      case undefined:
        label = date.toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
        break;
      default:
        label = date.toLocaleString([], { dateStyle: 'short', timeStyle: 'short' });
    }
  }
  return (
    <time className="discord-time" dateTime={iso} title={iso}>
      {label}
    </time>
  );
}
