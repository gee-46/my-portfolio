import { writeFileSync } from "node:fs";
import { projects } from "../src/data/projects.ts";
import { achievements } from "../src/data/recognition.ts";
import { certificates, purposes } from "../src/data/credentials.ts";
import { roles, highlights } from "../src/data/experience.ts";
const experience = roles.map(
  ({ organization, role, duration, id, tags, keyPoints }) => ({
    organization,
    role,
    duration,
    tags,
    keyPoints,
    text: highlights[id].text,
  }),
);
const badges = certificates.map(
  ({ title, issuer, verifyUrl, date, image, description, skills }) => ({
    date,
    image,
    description,
    skills,
    title,
    issuer,
    verifyUrl,
  }),
);
writeFileSync(
  "public/game/profile.js",
  "const profile = " +
    JSON.stringify(
      { projects, experience, achievements, badges, purposes },
      null,
      2,
    ) +
    ";\n",
);
