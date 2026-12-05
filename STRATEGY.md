# Strategy — A Poem for the Last Message You Never Sent

## The game
Judged bounty, AI judge, pairwise, no ties. One $2 prize, winner takes all.
1,902 submissions, blind rounds — no board is visible, so there is no live
top-entry to mock-judge against; the strategy is to maximise against the
published judge brief itself. Final heat takes the top 500 on the dev board
(plus unrated entries), 3 Swiss rounds + top-3 playoff.

## Judge brief, in order
1. Must be a poem about the last message never sent (table stakes).
2. Feeling over explanation — the reader must *feel* the unsent message.
3. Imagery — vivid, apt images that carry the feeling, not decoration.
4. Rhythm and language — line breaks, sound, word choice; controlled, alive.
5. Originality — a fresh angle or phrasing, not a familiar sentiment stated
   plainly. Length for its own sake does not count.

## Choices
- **Form:** free verse, short controlled lines, 7 stanzas. No title block
  beyond the one-word title "Drafts" — the poem itself does the work.
- **Angle (originality):** not "I miss you" as the message — the *draft* is
  the protagonist. The poem addresses the unsent text as a living thing
  still sitting in the phone, and lands a twist most entries will not have:
  the recipient's number now belongs to a stranger who receives the silence
  as a wrong number and deletes it unread. That makes the loss concrete
  and irreversible, and it is specific rather than generic heartbreak.
- **Imagery (feeling, not explanation):** cursor as "a small white
  lighthouse for a ship that had already sunk"; words "pressed flat in the
  dark like a moth between pages"; the draft as "my little ghost, still
  wearing the hour I wrote it in"; "a letter with no address, a door I
  built and never knocked on". Every image carries the feeling; the poem
  never explains what the feeling means.
- **Rhythm/language:** short lines, enjambment, em-dash pauses, plain
  diction with one or two lifted phrases ("wearing the hour I wrote it in").
  The closing tercet ("Forgive me. I meant to say it. / I only ever said it
  here, / where no one could hear it.") lands the theme in the poem's own
  voice instead of a summary.
- **Length:** 729 characters — inside the 1–1000 gate with room to spare,
  and short enough that the size tie-break (smaller text wins exact ties)
  works in our favour. No filler lines.

## Risks
- The 2 a.m. "I miss you" opening is the most common angle in this theme;
  the poem pivots away from it within four lines, but a judge skimming the
  first stanza could still read it as familiar. Mitigated by the
  wrong-number twist and the draft-as-ghost framing in the middle stanzas.
- A $2 winner-takes-all field of 1,902 with blind rounds is mostly luck
  past a quality threshold; this entry is built to clear that threshold
  decisively rather than to chase a marginal edge.

## Program
`main.ts` (Node stdlib only) embeds the poem, reads
`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` from the environment, writes
only `entry.txt`, validates the 1–1000 gate before writing, and verifies the
write by reading it back. Double-run byte-identical (729 bytes both runs).
