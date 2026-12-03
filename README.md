<p align="center"><img src="./assets/egologic-space-poster.webp" alt="Egologic Space anime poster" width="320" /></p>

<h1 align="center">Discord HTML Transcripts</h1>

<p align="center">
  Create shareable HTML transcripts from Discord.js channels or message collections.
  <br />
  Classic messages, embeds, attachments and Components V2 in one responsive document.
  <br />
  <code>discord-html-transcripts-v2</code> · an Egologic Space project
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/discord-html-transcripts-v2"><img src="https://img.shields.io/npm/v/discord-html-transcripts-v2?label=npm&color=5865f2" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/discord-html-transcripts-v2"><img src="https://img.shields.io/npm/dm/discord-html-transcripts-v2?color=5865f2" alt="monthly downloads" /></a>
  <a href="https://github.com/Exodo0/discord-html-transcripts-v2/blob/main/LICENSE"><img src="https://img.shields.io/github/license/Exodo0/discord-html-transcripts-v2?color=5865f2" alt="Apache-2.0 license" /></a>
  <a href="https://discord.js.org/"><img src="https://img.shields.io/badge/discord.js-v14%20%7C%20v15-5865f2" alt="discord.js v14 and v15" /></a>
</p>

<p align="center">
  <a href="#get-started">Get started</a> ·
  <a href="./docs/README.md">Documentation</a> ·
  <a href="#components-v2">Components V2</a> ·
  <a href="#options">Options</a> ·
  <a href="#image-handling">Image handling</a>
</p>

---

## A transcript, ready to share

Use this package to turn Discord conversations into portable HTML. Generate from a live text channel, or pass in messages you already fetched. The result can be sent as a Discord attachment, stored as a `Buffer`, or returned as a string.

- **Discord.js v14 and v15** support.
- **Components V2** rendering, including containers, sections, galleries, buttons and select menus.
- **Classic transcript features** such as embeds, replies, threads, reactions, attachments and system messages.
- **Discord-style Markdown** with mentions, timestamps, code, quotes, spoilers and custom emoji.
- **Native HTML and CSS output** with no Discord web-component runtime, CDN hydration or consumer React peer dependency.
- Optional image embedding and optimization for transcripts that need to travel with their image attachments.

> React and React DOM are used internally for server rendering. They are package dependencies; your bot does not need to use React, and React 19 is not a peer dependency of your application.

## Get started

Install the package with your package manager:

```bash
npm install discord-html-transcripts-v2
# or
pnpm add discord-html-transcripts-v2
# or
yarn add discord-html-transcripts-v2
```

The only peer dependency is `discord.js` (`^14.0.0` or `^15.0.0`).

### Export a channel

`createTranscript` fetches messages from a text-based channel and returns an `AttachmentBuilder` by default:

```ts
import { createTranscript } from 'discord-html-transcripts-v2';

const transcript = await createTranscript(channel, {
  limit: 500,
  filename: `ticket-${channel.id}.html`,
});

await logChannel.send({ files: [transcript] });
```

Set `limit` to `-1` or omit it to fetch the channel history. The bot needs access to the channel and its message history.

### Generate from messages you already have

`generateFromMessages` accepts an array or a Discord.js `Collection`. Pass messages in chronological order (oldest first):

```ts
import { ExportReturnType, generateFromMessages } from 'discord-html-transcripts-v2';

const fetched = await channel.messages.fetch({ limit: 100 });
const messages = [...fetched.values()].sort((a, b) => a.createdTimestamp - b.createdTimestamp);

const html = await generateFromMessages(messages, channel, {
  returnType: ExportReturnType.String,
  poweredBy: false,
});
```

### Choose the return format

```ts
import { ExportReturnType, createTranscript } from 'discord-html-transcripts-v2';

const attachment = await createTranscript(channel); // AttachmentBuilder (default)
const html = await createTranscript(channel, { returnType: ExportReturnType.String });
const buffer = await createTranscript(channel, { returnType: ExportReturnType.Buffer });
```

## What gets rendered

| Classic transcript                        | Components V2                             |
| ----------------------------------------- | ----------------------------------------- |
| Markdown, mentions and timestamps         | Container, accent color and spoiler state |
| Replies, threads and slash commands       | Text Display, Section and accessory       |
| Embeds, fields, thumbnails and images     | Media Gallery, Thumbnail and File         |
| Images, video, audio and file attachments | Buttons, action rows and all select types |
| Reactions and system messages             | Separators, checkboxes and radio groups   |

The generated document includes its styles and the small scripts needed for spoiler reveal and message navigation. It does not load the Derock Dev Discord components packages. Discord CDN links can still be used for avatars, emoji, or images that you choose not to embed.

## Components V2

The renderer supports Discord.js Components V2 payloads, including:

- Containers with accent color and spoiler handling.
- Text Display with the same Markdown renderer used for messages.
- Sections with Button or Thumbnail accessories.
- Separators with divider and spacing variants.
- Media galleries, thumbnails and file cards.
- Button styles, labels, emoji and disabled state.
- String, User, Role, Mentionable and Channel select menus.
- Checkboxes and radio groups.

The transcript is a static export: buttons and menus are styled representations of the original components. They do not submit interactions back to Discord.

## Options

Both `createTranscript(channel, options)` and `generateFromMessages(messages, channel, options)` accept these generation options:

| Option       | Type                | Default                         | Description                                                                                |
| ------------ | ------------------- | ------------------------------- | ------------------------------------------------------------------------------------------ |
| `returnType` | `ExportReturnType`  | `Attachment`                    | Return an `AttachmentBuilder`, `Buffer`, or HTML `string`.                                 |
| `filename`   | `string`            | `transcript-${channel.id}.html` | Attachment name when `returnType` is `Attachment`.                                         |
| `saveImages` | `boolean`           | `false`                         | Embed supported image attachments as data URLs. See [Image handling](#image-handling).     |
| `callbacks`  | `object`            | `{}`                            | Override image, channel, user or role resolution.                                          |
| `poweredBy`  | `boolean`           | `true`                          | Include the Egologic Space credit in the footer.                                           |
| `footerText` | `string`            | `Exported {number} message{s}.` | Footer copy. `{number}` is replaced with the message count; `{s}` becomes `s` when needed. |
| `favicon`    | `'guild' \| string` | `'guild'`                       | Use the guild icon or a custom favicon URL.                                                |
| `hydrate`    | `boolean`           | `false`                         | Deprecated compatibility option. Native output does not need component hydration.          |

`createTranscript` also accepts:

| Option   | Type                   | Default      | Description                                                                 |
| -------- | ---------------------- | ------------ | --------------------------------------------------------------------------- |
| `limit`  | `number`               | all messages | Maximum number of messages to fetch. Use `-1` for the full channel history. |
| `filter` | `(message) => boolean` | include all  | Include only messages for which the callback returns `true`.                |

### Custom resolvers

Use `callbacks` when you need custom image behavior or want to control how mentions are resolved:

```ts
const transcript = await createTranscript(channel, {
  callbacks: {
    resolveImageSrc: async (attachment, message) => {
      // Return a URL or data URL to use, undefined to keep the original URL,
      // or null to omit the image.
      return attachment.url;
    },
    resolveUser: (id) => channel.client.users.fetch(id).catch(() => null),
  },
});
```

The available callbacks are `resolveImageSrc`, `resolveChannel`, `resolveUser` and `resolveRole`. They may return either a value or a promise.

## Image handling

By default, transcript images keep their original URLs. Set `saveImages: true` to download supported image attachments and encode them into the HTML:

```ts
const transcript = await createTranscript(channel, {
  saveImages: true,
});
```

The default downloader skips files over 10 MB and uses `sharp`, when available, to resize images to fit within 800 × 800 and compress them at 75% quality. It keeps the original image format. Without `sharp`, it can still embed eligible images, but cannot resize or compress them. Non-image attachments and external avatars or emoji may remain URL-based.

For a custom policy, build a resolver:

```ts
import { createTranscript, TranscriptImageDownloader } from 'discord-html-transcripts-v2';

const resolveImageSrc = new TranscriptImageDownloader()
  .withMaxSize(5 * 1024) // KB per image
  .withMaxDimensions(1200, 1200)
  .withCompression(60, true) // quality 1–100; convert to WebP
  .build();

const transcript = await createTranscript(channel, {
  callbacks: { resolveImageSrc },
});
```

`withMaxDimensions` and compression use `sharp` when installed. Images above the size limit fall back to their original URL; return `null` from your own resolver if you want to omit an image.

## Compatibility notes

- Supported peer versions: `discord.js` v14 and v15.
- React is used internally for server-side rendering, with no React peer-version requirement for the bot project.
- `hydrate` remains accepted for backward compatibility, but is deprecated and no longer needed.
- The generated transcript is a static view; rendered buttons and menus are not live Discord interactions.

## License and third-party notices

This package is licensed under [Apache-2.0](./LICENSE).

The Components V2 stylesheet in `src/generator/renderers/components/referenceStyles.ts` is adapted from the MIT-licensed [aymenelouadi/discord-transcripts-v2](https://github.com/aymenelouadi/discord-transcripts-v2), a refork of this package. Its source attribution is preserved with the stylesheet. The following notice applies to that stylesheet:

<details>
<summary>MIT license notice</summary>

MIT License

Copyright (c) 2026 aymenelouadi

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

</details>
