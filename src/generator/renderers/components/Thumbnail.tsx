import React from 'react';
import { DiscordSpoiler } from '../primitives';

interface DiscordThumbnailProps {
  url: string;
  description?: string;
  spoiler?: boolean;
}

function DiscordThumbnail({ url, description, spoiler }: DiscordThumbnailProps) {
  const thumbnail = (
    <div className="dcv2-thumbnail">
      <img src={url} alt={description || 'Thumbnail'} loading="lazy" />
    </div>
  );

  if (spoiler) {
    return <DiscordSpoiler>{thumbnail}</DiscordSpoiler>;
  }

  return thumbnail;
}

export default DiscordThumbnail;
