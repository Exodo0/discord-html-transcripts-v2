import { type Awaitable, type Channel, type Message, type Role, type User } from 'discord.js';
import { prerenderToNodeStream } from 'react-dom/static';
import React from 'react';
import { revealSpoiler, scrollToMessage } from '../static/client';
import DiscordMessages from './transcript';
import type { ResolveImageCallback } from '../downloader/images';
import { streamToString } from '../utils/utils';

export type RenderMessageContext = {
  messages: Message[];
  channel: Channel;

  callbacks: {
    resolveImageSrc: ResolveImageCallback;
    resolveChannel: (channelId: string) => Awaitable<Channel | null>;
    resolveUser: (userId: string) => Awaitable<User | null>;
    resolveRole: (roleId: string) => Awaitable<Role | null>;
  };

  poweredBy?: boolean;
  footerText?: string;
  saveImages: boolean;
  favicon: 'guild' | string;
  /** @deprecated Native HTML output no longer requires hydration. */
  hydrate: boolean;
};

export default async function render({ messages, channel, callbacks, ...options }: RenderMessageContext) {
  const { prelude } = await prerenderToNodeStream(
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* favicon */}
        <link
          rel="icon"
          type="image/png"
          href={
            options.favicon === 'guild'
              ? channel.isDMBased()
                ? undefined
                : (channel.guild.iconURL({ size: 16, extension: 'png' }) ?? undefined)
              : options.favicon
          }
        />

        {/* title */}
        <title>{channel.isDMBased() ? 'Direct Messages' : channel.name}</title>

        {/* message reference handler */}
        <script
          dangerouslySetInnerHTML={{
            __html: scrollToMessage,
          }}
        />

      </head>

      <body
        style={{
          margin: 0,
          minHeight: '100vh',
        }}
      >
        <DiscordMessages messages={messages} channel={channel} callbacks={callbacks} {...options} />
      </body>

      {/* Native HTML needs no web-component hydration; this only enables spoiler interaction. */}
      <script dangerouslySetInnerHTML={{ __html: revealSpoiler }}></script>
    </html>
  );

  const markup = await streamToString(prelude);

  return markup;
}
