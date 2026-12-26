// Coordinates in CSS pixels, time in seconds. Start positions are viewport fractions.
export const identities = [
  ["Python", "#77b5ff", .15, .28],
  ["Vision", "#ff8aca", .78, .18],
  ["RAG", "#52e39a", .88, .63],
  ["PyTorch", "#ffbb36", .22, .79],
  ["SQL", "#bb8aff", .53, .84],
  ["FastAPI", "#46dcf5", .65, .37],
  ["Git", "#ff6b56", .34, .17],
  ["LLM", "#fcec58", .08, .53],
  ["GeoAI", "#fc8946", .76, .88],
  ["OCR", "#eeeef2", .41, .63],
  ["API", "#9e96fb", .81, .43],
  ["Docker", "#72e977", .19, .38],
] as const;

export const config = {
  count: 8, mobileCount: 5, mobileWidth: 720, seed: 4639,
  minSpeed: 112, maxSpeed: 245, acceleration: 1850,
  separationRadius: 72, attraction: 6.8, clustering: 5.4,
  scrollInfluence: .065, opacity: .9, labelSize: 9,
};

// Normalised target ranges, adjustable independently of document layout.
export const zones = {
  home: [.05, .94, .13, .91],
  work: [.04, .96, .15, .92],
  achievements: [.06, .94, .14, .89],
  recognition: [.07, .91, .23, .85],
  about: [.06, .94, .15, .9],
  "open-source": [.05, .94, .13, .9],
  experience: [.06, .94, .13, .9],
  contact: [.81, .95, .63, .79],
} as const;
export type Section = keyof typeof zones;
type State = "SPAWNING" | "ROAMING" | "SEEKING" | "HOVERING" | "AVOIDING"
  | "CLUSTERING" | "DISENGAGING" | "IDLE";

export interface Agent {
  id: number;
  label: string;
  color: string;
  seed: number;
  state: State;
  section: Section;
  x: number; y: number;
  vx: number; vy: number;
  ax: number; ay: number;
  tx: number; ty: number;
  speed: number;
  timer: number;
  phase: number;
}

// Independent PRNG per agent so adding labels doesn't alter other random streams.
function random(agent: Agent) {
  agent.seed = (Math.imul(agent.seed, 1664525) + 1013904223) >>> 0;
  return agent.seed / 4294967296;
}

function transition(a: Agent, state: State, seconds: number) {
  a.state = state;
  a.timer = seconds;
}

function chooseTarget(a: Agent, width: number, height: number) {
  const [left, right, top, bottom] = a.section === "contact" && width < config.mobileWidth
    ? [.65, .91, .63, .79] : zones[a.section];
  let x = left + random(a) * (right - left);
  const y = top + random(a) * (bottom - top);
  // Prefer the space on either side of the portrait.
  if (a.section === "home" && x > .33 && x < .67 && y < .8) x += x < .5 ? -.22 : .22;
  if (a.section === "home" && x < .33 && y > .3) x = .69 + random(a)*.18;
  a.tx = x * width;
  a.ty = y * height;
}

export function createAgents(width: number, height: number, seed = config.seed): Agent[] {
  return identities.slice(0, config.count).map(([label, color, x, y], id) => {
    const a: Agent = {
      id, label, color, seed: seed ^ Math.imul(id + 1, 2654435761),
      state: "SPAWNING", section: "home", x: width * x, y: height * y,
      vx: 0, vy: 0, ax: 0, ay: 0, tx: 0, ty: 0, speed: 0, timer: 0, phase: 0,
    };
    a.speed = config.minSpeed + random(a) * (config.maxSpeed - config.minSpeed);
    a.phase = random(a) * Math.PI * 2;
    a.vx = Math.cos(a.phase) * a.speed;
    a.vy = Math.sin(a.phase) * a.speed;
    a.timer = .18 + random(a) * .6;
    chooseTarget(a, width, height);
    return a;
  });
}

export function resizeAgents(agents: Agent[], scaleX: number, scaleY: number) {
  for (const a of agents) {
    a.x *= scaleX;
    a.y *= scaleY;
    a.tx *= scaleX;
    a.ty *= scaleY;
  }
}

function updateBehavior(a: Agent, section: Section, w: number, h: number) {
  const leavingContact = a.section === "contact" && section !== "contact";
  a.section = section;
  const distance = Math.hypot(a.tx - a.x, a.ty - a.y);
  if (section === "contact") {
    if (a.state !== "CLUSTERING" || (a.timer <= 0 && distance < 72)) {
      chooseTarget(a, w, h);
      transition(a, "CLUSTERING", 1 + random(a) * 2);
    }
  } else if (leavingContact) {
    chooseTarget(a, w, h);
    transition(a, "DISENGAGING", .7 + random(a));
  } else if (a.timer <= 0) {
    chooseTarget(a, w, h);
    transition(a, random(a) < .55 ? "ROAMING" : "SEEKING", 1.4 + random(a) * 2.8);
  } else if (distance < 26 && (a.state === "SEEKING" || a.state === "ROAMING")) {
    transition(a, random(a) < .2 ? "IDLE" : "HOVERING", .25 + random(a) * .55);
  }
}

// Use two passes so every agent sees its neighbours at the same instant.
export function step(agents: Agent[], count: number, width: number, height: number,
  section: Section, seconds: number, scrollSpeed = 0) {
  const dt = Math.min(.05, Math.max(0, seconds));
  const scale = width < config.mobileWidth ? .5 : Math.min(1.3, width / 1440);
  const radius = config.separationRadius * Math.max(.78, scale);
  const padX = Math.min(44, width / 5);
  const padY = Math.min(38, height / 5);
  for (let i = 0; i < count; i++) {
    const a = agents[i];
    a.timer -= dt;
    a.phase += dt * (1.1 + a.speed / 100);
    updateBehavior(a, section, width, height);
    const gathering = a.state === "CLUSTERING";
    const speed = a.speed * scale;
    const dx = a.tx - a.x, dy = a.ty - a.y;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const bend = (a.state === "ROAMING" ? .42 : .09) * Math.sin(a.phase);
    // Fast sweeps interspersed with slower drifts and short pauses.
    const cruise = speed * (gathering ? 2.65 : a.state === "SEEKING" ? 3.3 : 1);
    const braking = Math.sqrt(1.5 * config.acceleration * distance);
    const approach = Math.min(distance * 3.4, cruise, braking) / distance;
    let vx = (dx - bend * dy) * approach;
    let vy = (dy + bend * dx) * approach;
    if (a.state === "IDLE") vx = vy = 0;
    if (!gathering) vy -= Math.max(-65, Math.min(65, scrollSpeed * config.scrollInfluence));

    for (let j = 0; j < count; j++) {
      if (i === j) continue;
      const sx = a.x - agents[j].x, sy = (a.y - agents[j].y) * 1.9;
      const d = Math.hypot(sx, sy);
      if (d >= radius) continue;
      const push = (radius - d) * 5 / Math.max(d, .1);
      vx += sx * push;
      vy += sy * push;
      if (!gathering && d < radius * .68 && a.state !== "DISENGAGING") {
        transition(a, "AVOIDING", .4);
      }
    }

    const marginX = Math.min(padX + 30, width / 3);
    const marginY = Math.min(padY + 38, height / 3);
    vx += (Math.max(marginX, Math.min(width - marginX, a.x)) - a.x) * 5;
    vy += (Math.max(marginY, Math.min(height - marginY, a.y)) - a.y) * 5;
    const gain = gathering ? config.clustering : config.attraction;
    const force = Math.min(gain, config.acceleration / Math.max(1, Math.hypot(vx - a.vx, vy - a.vy)));
    a.ax = (vx - a.vx) * force;
    a.ay = (vy - a.vy) * force;
  }
  for (let i = 0; i < count; i++) {
    const a = agents[i];
    a.vx += a.ax * dt;
    a.vy += a.ay * dt;
    a.x = Math.max(padX, Math.min(width - padX, a.x + a.vx * dt));
    a.y = Math.max(padY, Math.min(height - padY, a.y + a.vy * dt));
  }
}