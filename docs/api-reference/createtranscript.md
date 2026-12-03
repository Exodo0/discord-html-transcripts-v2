---
description: Create an HTML transcript by fetching messages from a Discord.js channel.
---

# `createTranscript`

Fetch messages from a text-based Discord.js channel and render them as an HTML transcript. By default, the function fetches the channel history and returns a Discord.js `AttachmentBuilder`.

```ts
import { createTranscript } from 'discord-html-transcripts-v2';

const transcript = await createTranscript(channel, {
  limit: 500,
  filename: `transcript-${channel.id}.html`,
});

await archiveChannel.send({ files: [transcript] });
```

## CommonJS

```js
const { createTranscript } = require('discord-html-transcripts-v2');

const transcript = await createTranscript(channel, {
  limit: 500,
});

await archiveChannel.send({ files: [transcript] });
```

## Signature

```ts
createTranscript<T extends ExportReturnType = ExportReturnType.Attachment>(
  channel: TextBasedChannel,
  options?: CreateTranscriptOptions<T>,
): Promise<ObjectType<T>>
```

The bot must be able to view the channel and read its message history.

## Parameters

### `channel: TextBasedChannel`

The channel whose messages should be exported. This can be a text channel, announcement channel, thread, or another Discord.js text-based channel.

### `options: CreateTranscriptOptions`

`createTranscript` accepts all [shared generation options](#shared-generation-options), plus the following channel-fetching options:

| Option   | Type                                     | Default      | Description                                                                         |
| -------- | ---------------------------------------- | ------------ | ----------------------------------------------------------------------------------- |
| `limit`  | `number`                                 | All messages | Maximum number of messages to fetch. Omit it or use `-1` to fetch the full history. |
| `filter` | `(message: Message<boolean>) => boolean` | Include all  | Return `true` for each message to include in the transcript.                        |

## Shared generation options

| Option       | Type                | Default                         | Description                                                                                 |
| ------------ | ------------------- | ------------------------------- | ------------------------------------------------------------------------------------------- |
| `returnType` | `ExportReturnType`  | `Attachment`                    | Return an `AttachmentBuilder`, `Buffer`, or HTML `string`.                                  |
| `filename`   | `string`            | `transcript-${channel.id}.html` | Attachment name when the return type is `Attachment`.                                       |
| `saveImages` | `boolean`           | `false`                         | Embed supported image attachments as data URLs. Other remote assets may remain URL-based.   |
| `callbacks`  | `object`            | `{}`                            | Custom image, channel, user and role resolvers.                                             |
| `poweredBy`  | `boolean`           | `true`                          | Include the Egologic Space credit in the footer.                                            |
| `footerText` | `string`            | `Exported {number} message{s}.` | Footer text. `{number}` is replaced with the count; `{s}` is replaced with `s` when needed. |
| `favicon`    | `'guild' \| string` | `'guild'`                       | Use the guild icon or a custom favicon URL.                                                 |
| `hydrate`    | `boolean`           | `false`                         | Deprecated compatibility option. Native HTML output does not need hydration.                |

### Return formats

```ts
import { ExportReturnType, createTranscript } from 'discord-html-transcripts-v2';

const attachment = await createTranscript(channel);
const html = await createTranscript(channel, { returnType: ExportReturnType.String });
const buffer = await createTranscript(channel, { returnType: ExportReturnType.Buffer });
```

### Image handling

`saveImages` is `false` by default. Setting it to `true` downloads supported image attachments and embeds them in the HTML. The default downloader has a 10 MB per-image limit and uses `sharp` for resizing and compression when it is installed. See [Image handling](../../README.md#image-handling) for a custom resolver and details about external avatars and emoji.

### Custom callbacks

Use `callbacks` to customize image handling or how mentions resolve. The image resolver may return a URL or data URL; return `undefined` to keep the original URL, or `null` to omit the image.

```ts
const transcript = await createTranscript(channel, {
  callbacks: {
    resolveImageSrc: async (attachment, message) => attachment.url,
    resolveUser: (id) => channel.client.users.fetch(id).catch(() => null),
  },
});
```

Available resolvers: `resolveImageSrc`, `resolveChannel`, `resolveUser` and `resolveRole`.
