## 2026-02-12 - O(N^2) Command Registration
**Learning:** The command palette used `array.find()` to prevent duplicates during registration. Since commands are registered one by one in a loop (especially from quick launch links), this created an O(N^2) initialization bottleneck.
**Action:** Always use a `Set<string>` for ID tracking when registering items in a potentially large list, ensuring O(1) lookup and O(N) total initialization time.

## 2026-02-13 - Batch Command Registration
**Learning:** The `init-command-palette.client.ts` plugin registered commands sequentially using `registerCommand`. This resulted in Vue reactivity overhead for each registered command, negatively impacting initialization performance.
**Action:** Always batch updates when registering multiple commands simultaneously by creating an array of command objects and using the `registerCommands` method to minimize Vue reactivity overhead.
