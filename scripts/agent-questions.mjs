import { writeFile } from 'node:fs/promises';
import guide from '../public/little-bird/guide.mjs';

const packet = {
    studio: guide.studio,
    instructions: "Use only the founder’s approved, non-confidential information. Fill the answers object using the questions below. Paste just that object in Little Bird chat for review. The founder chooses whether to request a quote or transcript.",
    questions: Object.fromEntries(guide.fields.map(field => [field.key, field.prompt])),
    answers: Object.fromEntries(guide.fields.map(field => [field.key, ""])),
};
await writeFile('public/little-bird/agent-questions.json', JSON.stringify(packet, null, 2) + '\n');
