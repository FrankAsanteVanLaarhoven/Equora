export const companionPets = [
  { name: "Codex", emoji: "💻", description: "The original Codex companion." },
  { name: "Dewey", emoji: "💧", description: "A calm companion for focused workspace days." },
  { name: "Fireball", emoji: "🔥", description: "Hot path energy for fast iteration." },
  { name: "Hoots", emoji: "🦉", description: "A sharp-eyed owl for polished work in a blink." },
  { name: "Rocky", emoji: "🪨", description: "A steady rock for when the inbox gets out of control." },
  { name: "Seedy", emoji: "🌱", description: "Small green shoots for new ideas." },
  { name: "Stacky", emoji: "🧱", description: "A balanced stack for deep work." },
  { name: "BSOD", emoji: "🤖", description: "A tiny blue-screen gremlin." },
  { name: "Null Signal", emoji: "📡", description: "Quiet signal from the void." },
  { name: "Do not show pet", emoji: "", description: "Keep the workspace clear of a companion." },
];

const hidden = companionPets[companionPets.length - 1];
export function companionFor(assignments, profileId) {
  const name = assignments?.[profileId];
  const pet = companionPets.find((item) => item.name === name) || hidden;
  return pet === hidden ? null : pet;
}
