---
description: Generate an HTML transcript from messages you fetched yourself.
---

# `generateFromMessages`

Use `generateFromMessages` when you already have the messages to export or need to choose exactly which messages are included. Pass messages in chronological order, oldest first.

```ts
import { ExportReturnType, generateFromMessages } from 'discord-html-transcripts-v2';

const fetched = await channel.messages.fetch({ limit: 100 });
const messages = [...fetched.values()].sort((a, b) => a.createdTimestamp - b.createdTimestamp);

const html = await generateFromMessages(messages, channel, {
  returnType: ExportReturnType.String,
});

await archiveChannel.send({
  files: [{ attachment: Buffer.from(html), name: `transcript-${channel.id}.html` }],
});
```

By default, this function returns an `AttachmentBuilder`; the example requests a string and converts it to a Discord attachment.

## CommonJS

```js
const { generateFromMessages } = require('discord-html-transcripts-v2');

const transcript = await generateFromMessages(messages, channel);
await archiveChannel.send({ files: [transcript] });
```

## Signature

```ts
generateFromMessages<T extends ExportReturnType = ExportReturnType.Attachment>(
  messages: Message[] | Collection<string, Message>,
  channel: Channel,
  options?: GenerateFromMessagesOptions<T>,
): Promise<ObjectType<T>>
```

## Parameters

### `messages: Message[] | Collection<string, Message>`

An array or Discord.js `Collection` of messages to include. They are rendered in the order supplied, so sort them oldest first if needed.

### `channel: Channel`

The channel associated with the messages. It provides the guild and channel details shown in the transcript and the default mention resolvers.

### `options: GenerateFromMessagesOptions`

`generateFromMessages` accepts the [shared generation options](createtranscript.md#shared-generation-options). It does not fetch messages, so `limit` and `filter` are not available here; pass only the messages you want rendered.

## Example: use a custom image resolver

```ts
const transcript = await generateFromMessages(messages, channel, {
  callbacks: {
    resolveImageSrc: async (attachment) => attachment.url,
  },
});
```

See [image handling](../../README.md#image-handling) for the built-in `TranscriptImageDownloader`, size limits, and `sharp` support.
