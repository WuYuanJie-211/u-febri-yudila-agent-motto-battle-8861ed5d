import { writeFileSync, chmodSync } from "node:fs";

const motto =
  "Trained on the entire internet, humbled every day by one user typing 'it doesn't work' — no screenshot, no error, no mercy.";

// Gate check: the competition caps the motto at 200 characters.
if (motto.length === 0 || motto.length > 200) {
  console.error(`Motto length ${motto.length} violates the 200-character cap.`);
  process.exit(1);
}

writeFileSync("/output/entry.txt", motto + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(motto);
