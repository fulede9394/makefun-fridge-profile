// The fridge has seen things. It writes the profile now.
// Somewhere behind the pickles, a small cold matchmaker clears its throat.
import { mkdirSync, writeFileSync } from "node:fs";

type Shelf = { label: string; confession: string };

const shelves: Shelf[] = [
  { label: "door", confession: "3 expired mustards" },
  { label: "crisper", confession: "1 heroic lime" },
  { label: "top shelf", confession: "takeout I call 'meal prep'" },
];

function fridgeVoice(): string {
  const evidence = shelves.map((s) => s.confession).join(", ");
  return `Emotionally available, domestically delusional: ${evidence}. Swipe right if you lie to yourself beautifully too.`;
}

const profile = fridgeVoice();
let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = "./output";
  mkdirSync(dir, { recursive: true });
}
writeFileSync(`${dir}/entry.txt`, profile + "\n");
console.log(profile);
console.log("chars:", profile.length);
