---
description: Egologic Space documentation for Discord HTML Transcripts.
---

# Egologic Space

## Discord HTML Transcripts

Create shareable HTML transcripts from Discord.js channels or message collections. The export includes classic messages, embeds, attachments and Discord Components V2, rendered as native HTML and CSS.

> A developer tool from **Egologic Space**.

## Install

Choose one package manager:

```bash
npm install discord-html-transcripts-v2
```

```bash
pnpm add discord-html-transcripts-v2
```

```bash
yarn add discord-html-transcripts-v2
```

The package supports `discord.js` v14 and v15. React is used internally for server rendering; your bot does not need a React peer dependency.

## Quick start

```ts
import { createTranscript } from 'discord-html-transcripts-v2';

const transcript = await createTranscript(channel, {
  limit: 500,
  filename: `transcript-${channel.id}.html`,
});

await archiveChannel.send({ files: [transcript] });
```

`createTranscript` returns a Discord.js `AttachmentBuilder` by default. You can also request a `Buffer` or an HTML string. See the [API reference](SUMMARY.md) and the [full README](../README.md) for options and image handling.

## Documentation

- [Create a transcript from a channel](api-reference/createtranscript.md)
- [Generate from messages](api-reference/generatefrommessages.md)
- [Archive transcripts and their images](guides/archiving-transcripts.md)

## Contributing and support

- [Source code](https://github.com/Exodo0/discord-html-transcripts-v2)
- [Report a bug or request a feature](https://github.com/Exodo0/discord-html-transcripts-v2/issues)

The docs are standard Markdown and live in the repository's `docs/` directory.
