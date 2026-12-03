import React from 'react';
import { SeparatorSpacingSize } from 'discord.js';

function DiscordSeparator({ divider, spacing }: { divider: boolean; spacing: SeparatorSpacingSize }) {
  const isLarge = spacing === SeparatorSpacingSize.Large;

  return (
    <div className={`dcv2-separator ${isLarge ? 'dcv2-separator-spacing-lg' : 'dcv2-separator-spacing-sm'}`}>
      {divider && <hr className="dcv2-separator-line" />}
    </div>
  );
}

export default DiscordSeparator;
