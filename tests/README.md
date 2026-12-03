# Manual Discord integration checks

These scripts connect to Discord and use the channel configured in a local `.env` file. They send messages to that channel, so use a private test channel.

```env
TOKEN=your-bot-token
CHANNEL=your-test-channel-id
```

Run either check with:

```bash
pnpm test:typescript
pnpm test:send-components-v2
```

`test:typescript` creates and sends a transcript from the configured channel. `test:send-components-v2` posts sample buttons, menus, galleries and layout components so they can be captured in a transcript. These are manual integration scripts; the default `pnpm test` command is not configured as a test suite.
