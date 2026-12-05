import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const poem = `Drafts (1)

2:14 a.m. The phone lit my hands
like a small, patient window.

I typed: Dad's chair is still pulled out at the table.
I typed: I kept the blue mug, the chipped one.
I typed: sorry I left before the coffee went cold—
then watched autocorrect turn sorry
into a word I didn't mean, and mean it less.

Your name sat at the top, green dot gone.
Three dots never came. Mine came and went,
came and went, a tide learning the shore.

In the morning I made tea for two
out of habit, and drank both standing up.

I didn't send it. I saved it where
all my bravest sentences live:
unread, unanswered, perfectly pronounced
in the dark, to no one, at 2:14 a.m.
`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, poem, "utf8");
chmodSync(outFile, 0o644);
