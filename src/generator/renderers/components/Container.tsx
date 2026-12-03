import React from 'react';
import { DiscordSpoiler } from '../primitives';

interface DiscordContainerProps {
  children: React.ReactNode;
  accentColor?: number;
  spoiler?: boolean;
}

function DiscordContainer({ children, accentColor, spoiler }: DiscordContainerProps) {
  const hasAccent = accentColor !== undefined && accentColor !== null;
  const accent = `#${accentColor?.toString(16).padStart(6, '0')}`;
  const container = (
    <div className={`dcv2-container${hasAccent ? ' has-accent' : ''}`}>
      <div className="dcv2-container-accent-wrap">
        {hasAccent && <div className="dcv2-container-accent-bar" style={{ backgroundColor: accent }} />}
        <div className="dcv2-container-inner">{children}</div>
      </div>
    </div>
  );

  if (spoiler) {
    return <DiscordSpoiler>{container}</DiscordSpoiler>;
  }

  return container;
}

export default DiscordContainer;
