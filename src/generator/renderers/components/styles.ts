import type { CSSProperties } from 'react';
import { ButtonStyle } from 'discord.js';
import { referenceStyles } from './referenceStyles';

// Container styles
export const containerStyle = {
  display: 'grid',
  gap: '3px',
  width: '100%',
  maxWidth: '520px',
  borderRadius: '10px',
  overflow: 'hidden',
} satisfies CSSProperties;

// Base image style
export const baseImageStyle = {
  overflow: 'hidden',
  position: 'relative',
  background: '#111214',
} satisfies CSSProperties;

// Button style mapping
export const ButtonStyleMapping = {
  [ButtonStyle.Primary]: 'primary',
  [ButtonStyle.Secondary]: 'secondary',
  [ButtonStyle.Success]: 'success',
  [ButtonStyle.Danger]: 'destructive',
  [ButtonStyle.Link]: 'link',
  [ButtonStyle.Premium]: 'premium',
} as const;

const nativeStyles = `
  /* Discord V2 Container */
  .discord-v2-container {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 524px;
    background-color: #2b2d31;
    border-radius: 8px;
    overflow: hidden;
    box-sizing: border-box;
  }

  /* Text Display */
  .discord-text-display {
    font-family: Whitney, "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 14px;
    line-height: 1.375rem;
    color: #dbdee1;
    word-wrap: break-word;
    overflow-wrap: break-word;
    white-space: pre-wrap;
  }

  /* Separator */
  .discord-separator {
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
  }

  /* Section */
  .discord-section {
    display: flex;
    flex-direction: row;
    width: 100%;
    align-items: center;
    gap: 16px;
  }

  /* Media Gallery */
  .discord-media-gallery {
    border-radius: 8px;
    overflow: hidden;
  }

  /* Buttons */
  .discord-button {
    color: #ffffff !important;
    padding: 2px 16px;
    border-radius: 8px;
    text-decoration: none !important;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 500;
    height: 32px;
    min-height: 32px;
    min-width: 60px;
    cursor: pointer;
    font-family: Whitney, "Helvetica Neue", Helvetica, Arial, sans-serif;
    text-align: center;
    box-sizing: border-box;
    border: none;
    outline: none;
    transition: background-color 0.2s ease, opacity 0.2s ease;
    white-space: nowrap;
    line-height: 1;
    gap: 8px;
  }

  .discord-button:hover {
    opacity: 0.85;
  }

  .discord-button-primary {
    background-color: #5865f2;
  }

  .discord-button-secondary {
    background-color: #4e5058;
  }

  .discord-button-success {
    background-color: #248046;
  }

  .discord-button-destructive {
    background-color: #da373c;
  }

  /* Select Menu */
  .discord-select-menu {
    margin-top: 4px;
    margin-bottom: 4px;
    position: relative;
    width: 100%;
    max-width: 524px;
    height: 40px;
    background-color: #1e1f22;
    border-radius: 4px;
    color: #949ba4;
    cursor: default;
    font-family: Whitney, "Helvetica Neue", Helvetica, Arial, sans-serif;
    font-size: 14px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    justify-content: space-between;
    box-sizing: border-box;
    border: 1px solid #1e1f22;
  }

  .discord-select-menu:hover {
    background-color: #232428;
  }

  /* Discord Embed */
  .discord-embed {
    border-color: #5865f2;
  }

  :root {
    color-scheme: dark;
    --transcript-bg: #313338;
    --transcript-surface: #2b2d31;
    --transcript-raised: #232428;
    --transcript-text: #dbdee1;
    --transcript-muted: #949ba4;
    --transcript-accent: #5865f2;
    --transcript-border: #3f4147;
  }

  body {
    background: var(--transcript-bg);
    color: var(--transcript-text);
    font-family: Inter, Whitney, "Helvetica Neue", Helvetica, Arial, sans-serif;
  }

  .discord-messages {
    box-sizing: border-box;
    min-height: 100vh;
    width: 100%;
    overflow-wrap: anywhere;
    background: var(--transcript-bg);
    color: var(--transcript-text);
    font: 15px/1.45 Inter, Whitney, "Helvetica Neue", Helvetica, Arial, sans-serif;
  }

  .discord-header {
    position: sticky;
    top: 0;
    z-index: 20;
    padding: 16px clamp(16px, 4vw, 48px) 13px;
    background: rgba(43, 45, 49, .97);
    border-bottom: 1px solid var(--transcript-border);
    box-shadow: 0 2px 8px rgba(0, 0, 0, .15);
    backdrop-filter: blur(12px);
  }

  .discord-header-top, .discord-header-names { display: flex; align-items: center; }
  .discord-header-top { gap: 12px; min-width: 0; }
  .discord-header-icon, .discord-header-icon-fallback {
    width: 36px; height: 36px; flex: 0 0 36px; border-radius: 12px; object-fit: cover;
  }
  .discord-header-icon-fallback {
    display: grid; place-items: center; background: #3f4147; color: #b5bac1; font-size: 22px;
  }
  .discord-header-names { gap: 8px; min-width: 0; flex-wrap: wrap; }
  .discord-header-guild { color: #b5bac1; font-size: 13px; font-weight: 600; }
  .discord-header-channel { color: #f2f3f5; font-size: 17px; font-weight: 700; }
  .discord-header-topic { margin: 9px 0 0 48px; color: var(--transcript-muted); font-size: 13px; }

  .discord-message {
    display: flex;
    position: relative;
    gap: 16px;
    padding: 8px clamp(16px, 4vw, 48px);
    border-left: 3px solid transparent;
    transition: background-color .12s ease;
  }
  .discord-message:hover { background: rgba(4, 4, 5, .08); }
  .discord-message-target { animation: transcript-target-flash 1s ease; }
  @keyframes transcript-target-flash { 0%, 100% { background: transparent; } 20%, 70% { background: rgba(88, 101, 242, .18); } }
  .discord-message-highlight { background: rgba(250, 166, 26, .08); border-left-color: #faa61a; }
  .discord-message-server { border-left-color: #5865f2; }
  .discord-message-avatar { width: 40px; height: 40px; flex: 0 0 40px; }
  .discord-message-avatar img, .discord-reply-avatar, .discord-thread-message img {
    display: block; width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
  }
  .discord-message-avatar span {
    display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%;
    background: #404249; color: #dbdee1; font-weight: 700;
  }
  .discord-message-main { min-width: 0; flex: 1; }
  .discord-message-header { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px; min-height: 22px; }
  .discord-message-author { color: #f2f3f5; font-weight: 600; }
  .discord-message-timestamp, .discord-message-edited { color: var(--transcript-muted); font-size: 11px; }
  .discord-badge { display: inline-flex; align-items: center; padding: 1px 4px; border-radius: 3px; background: #5865f2; color: #fff; font-size: 9px; font-weight: 700; line-height: 1.4; }
  .discord-badge-bot { background: #5865f2; }
  .discord-badge-verified { background: #3ba55c; }
  .discord-role-badge { display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px; border-radius: 4px; background: #232428; color: #c9cbd0; font-size: 11px; }
  .discord-role-badge img { width: 12px; height: 12px; object-fit: contain; }
  .discord-message-content { min-width: 0; color: var(--transcript-text); line-height: 1.45; }
  .discord-message-content a, .discord-embed a { color: #00a8fc; text-decoration: none; }
  .discord-message-content a:hover, .discord-embed a:hover { text-decoration: underline; }

  .discord-command { display: inline-flex; align-items: center; gap: 5px; margin: 1px 0 5px; padding: 4px 8px; border-radius: 5px; background: #232428; color: #c9cdfb; font-size: 13px; font-weight: 600; }
  .discord-command-prefix { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; background: #5865f2; color: #fff; }
  .discord-inline-code { padding: 2px 4px; border-radius: 4px; background: #2b2d31; color: #f2f3f5; font: .9em ui-monospace, SFMono-Regular, Consolas, monospace; }
  .discord-code-block { max-width: 100%; margin: 6px 0; padding: 12px; overflow-x: auto; border: 1px solid #202124; border-radius: 6px; background: #1e1f22; color: #dbdee1; font: 13px/1.5 ui-monospace, SFMono-Regular, Consolas, monospace; white-space: pre; }
  .discord-quote { margin: 5px 0; padding: 2px 0 2px 12px; border-left: 4px solid #4e5058; color: #c9cbd0; }
  .discord-mention { display: inline; padding: 0 2px; border-radius: 3px; background: rgba(88, 101, 242, .25); color: #c9cdfb; font-weight: 500; }
  .discord-mention:hover, .discord-mention-highlight { background: #5865f2; color: #fff; }
  .discord-mention-role { color: #e5a7fa; }
  .discord-custom-emoji { width: 1.375em; height: 1.375em; margin: 0 1px; object-fit: contain; vertical-align: -.35em; }
  .discord-custom-emoji-embed { width: 1.2em; height: 1.2em; }
  .discord-custom-emoji-large { width: 2.5em; height: 2.5em; vertical-align: middle; }
  .discord-time { color: #00a8fc; cursor: default; }

  .discord-spoiler { display: inline-block; max-width: 100%; border-radius: 3px; background: #1e1f22; color: transparent; filter: blur(4px); cursor: pointer; user-select: none; transition: filter .15s ease, color .15s ease; }
  .discord-spoiler--revealed { color: inherit; filter: none; user-select: text; }
  .discord-spoiler img, .discord-spoiler video { display: block; max-width: 100%; }

  .discord-reply { display: flex; position: relative; align-items: center; gap: 7px; min-height: 22px; margin: 0 0 4px; padding-left: 34px; color: var(--transcript-muted); font-size: 12px; }
  .discord-reply-connector { position: absolute; top: 50%; left: 8px; width: 19px; height: 12px; border-top: 2px solid #4e5058; border-left: 2px solid #4e5058; border-radius: 6px 0 0; }
  .discord-reply-avatar { width: 16px; height: 16px; flex: 0 0 16px; }
  .discord-reply-body { min-width: 0; overflow: hidden; }
  .discord-reply-author { display: inline-flex; align-items: center; gap: 4px; margin-right: 5px; color: #f2f3f5; font-weight: 600; }
  .discord-reply-content { overflow: hidden; color: #b5bac1; text-overflow: ellipsis; white-space: nowrap; }
  .discord-reply-attachment { color: #b5bac1; }

  .discord-attachments { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px; margin-top: 6px; }
  .discord-attachment { display: block; max-width: min(100%, 550px); color: inherit; }
  .discord-attachment-image img { display: block; max-width: 100%; max-height: 600px; border-radius: 8px; object-fit: contain; }
  .discord-attachment-video video { display: block; max-width: 100%; max-height: 480px; border-radius: 8px; background: #000; }
  .discord-attachment-video > span, .discord-attachment-audio > span { display: block; margin-top: 4px; color: var(--transcript-muted); font-size: 12px; }
  .discord-attachment-audio { width: min(100%, 420px); }
  .discord-attachment-audio audio { display: block; width: 100%; }
  .discord-attachment-file { display: flex; align-items: center; gap: 12px; box-sizing: border-box; width: min(100%, 420px); min-height: 68px; padding: 12px; border: 1px solid var(--transcript-border); border-radius: 8px; background: #2b2d31; text-decoration: none; }
  .discord-file-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 7px; background: #1e1f22; color: #b5bac1; font-size: 20px; }
  .discord-file-details { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: 3px; overflow: hidden; }
  .discord-file-details strong { overflow: hidden; color: #00a8fc; text-overflow: ellipsis; white-space: nowrap; }
  .discord-file-details small { color: var(--transcript-muted); }
  .discord-file-download { color: var(--transcript-muted); font-size: 20px; }

  .discord-embed { box-sizing: border-box; position: relative; max-width: 520px; margin: 6px 0; padding: 12px 14px; overflow: hidden; border: 1px solid rgba(255,255,255,.08); border-left: 4px solid #5865f2; border-radius: 4px 8px 8px 4px; background: #2b2d31; color: #dbdee1; }
  .discord-embed::after { display: table; clear: both; content: ''; }
  .discord-embed-author { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; color: #f2f3f5; font-size: 13px; font-weight: 600; }
  .discord-embed-author img { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; }
  .discord-embed-title { margin: 0 0 6px; color: #fff; font-size: 15px; font-weight: 700; }
  .discord-embed-thumbnail { float: right; width: 80px; height: 80px; margin: 0 0 8px 12px; border-radius: 5px; object-fit: cover; }
  .discord-embed-description { margin: 4px 0 8px; line-height: 1.4; }
  .discord-embed-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 8px 0; }
  .discord-embed-field { min-width: 0; grid-column: 1 / -1; }
  .discord-embed-field-inline { grid-column: auto; }
  .discord-embed-field > strong { display: block; margin-bottom: 3px; color: #f2f3f5; font-size: 13px; }
  .discord-embed-field > div { font-size: 13px; line-height: 1.4; }
  .discord-embed-image { display: block; max-width: 100%; max-height: 360px; margin-top: 8px; border-radius: 5px; object-fit: contain; }
  .discord-embed-footer { display: flex; align-items: center; gap: 6px; margin-top: 10px; color: #b5bac1; font-size: 11px; }
  .discord-embed-footer img { width: 18px; height: 18px; border-radius: 50%; object-fit: cover; }

  .discord-reactions { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; }
  .discord-reaction { display: inline-flex; align-items: center; gap: 5px; min-height: 26px; padding: 2px 8px; border: 1px solid #3f4147; border-radius: 14px; background: #2b2d31; color: #dbdee1; font-size: 12px; }
  .discord-reaction img { width: 18px; height: 18px; object-fit: contain; }
  .discord-thread { max-width: 520px; margin-top: 8px; padding: 8px 10px; border: 1px solid var(--transcript-border); border-radius: 8px; background: #2b2d31; }
  .discord-thread-heading { display: flex; justify-content: space-between; gap: 8px; color: #f2f3f5; font-size: 13px; }
  .discord-thread-heading span { color: #00a8fc; font-size: 12px; }
  .discord-thread-preview { margin-top: 7px; color: #b5bac1; font-size: 12px; }
  .discord-thread-message { display: flex; align-items: center; gap: 7px; }
  .discord-thread-message img { width: 20px; height: 20px; flex: 0 0 20px; }
  .discord-thread-author { color: #f2f3f5; font-weight: 600; }
  .discord-system-message { padding: 8px clamp(16px, 4vw, 48px); color: #b5bac1; font-size: 14px; }
  .discord-system-message::before { display: inline-block; width: 22px; color: #3ba55c; font-weight: 700; }
  .discord-system-message-join::before { content: '+'; }
  .discord-system-message-pin::before { content: '⌑'; color: #faa61a; }
  .discord-system-message-boost::before { content: '✦'; color: #ff73fa; }
  .discord-system-message-thread::before { content: '↳'; color: #00a8fc; }
  .discord-action-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0; }

  @media (max-width: 560px) {
    .discord-message { gap: 10px; padding-right: 12px; padding-left: 12px; }
    .discord-message-avatar, .discord-message-avatar img, .discord-message-avatar span { width: 34px; height: 34px; }
    .discord-message-avatar { flex-basis: 34px; }
    .discord-header { padding-right: 14px; padding-left: 14px; }
    .discord-header-topic { margin-left: 0; }
    .discord-system-message { padding-right: 12px; padding-left: 12px; }
    .discord-embed-fields { grid-template-columns: 1fr; }
    .discord-embed-field-inline { grid-column: 1 / -1; }
  }
`;

export const globalStyles = `${nativeStyles}\n${referenceStyles}`;
