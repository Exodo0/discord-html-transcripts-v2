---
description: Choose image and return settings for transcripts you keep as archives.
---

# Archive a transcript

A transcript is a single HTML document with its styles included. By default, message images keep their original URLs, so the HTML stays smaller but those images still depend on Discord's CDN.

## Embed supported image attachments

Set `saveImages: true` to download eligible image attachments and encode them into the HTML:

```ts
const transcript = await createTranscript(channel, {
  saveImages: true,
});
```

The default downloader skips images over 10 MB. If `sharp` is installed, it resizes images to fit within 800 × 800 and compresses them at 75% quality while keeping the original format. Without `sharp`, eligible images can still be embedded without resizing or compression.

Embedding images increases the transcript file size. For very long channels, consider setting a message `limit` or using a custom resolver to enforce your own size policy.

## Choose how to store the result

- Use the default `AttachmentBuilder` return type to send the transcript to a Discord channel.
- Use `ExportReturnType.Buffer` to store the HTML in a database or file system.
- Use `ExportReturnType.String` when another service accepts HTML text.

```ts
import { ExportReturnType, createTranscript } from 'discord-html-transcripts-v2';

const html = await createTranscript(channel, {
  returnType: ExportReturnType.String,
  saveImages: true,
});
```

## What may still load from the network

`saveImages` handles supported image attachments. User avatars, emoji, and other assets that use remote URLs may still need a network connection when someone opens the transcript. Use `callbacks.resolveImageSrc` if you need to control specific image URLs.

See the [full image-handling guide](../../README.md#image-handling) and [`createTranscript` options](../api-reference/createtranscript.md#shared-generation-options).
