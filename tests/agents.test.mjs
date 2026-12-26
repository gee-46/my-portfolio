import { test } from "node:test";
import assert from "node:assert/strict";
import { config, createAgents, resizeAgents, step } from "../src/engine/agents/simulation.ts";

test("seeded runs are repeatable and stream identities stay independent", () => {
  const run = seed => {
    const agents = createAgents(1440, 900, seed);
    for (let i = 0; i < 240; i++) step(agents, agents.length, 1440, 900, "home", 1 / 60);
    return agents;
  };
  assert.deepEqual(run(46), run(46));
  assert.notDeepEqual(run(46), run(47));
  const agents = run(46);
  assert.equal(new Set(agents.map(a => a.seed)).size, agents.length);
  assert.equal(new Set(agents.map(a => Math.round(a.phase * 10))).size, agents.length);
});

for (const [w, h, count, x, y] of [[1440, 900, config.count, .88, .71], [375, 812, config.mobileCount, .78, .71]]) {
  test(`${w}px continuous scrolling, clustering and release`, () => {
    const agents = createAgents(w, h);
    const initial = agents.slice(0, count);
    const states = new Set(initial.map(a => a.state));
    const spread = () => initial.reduce((sum, a) => sum + Math.hypot(a.x / w - x, a.y / h - y), 0) / count;
    const run = (section, frames, speed) => {
      for (let i = 0; i < frames; i++) {
        const previous = initial.map(a => [a.x, a.y, a.vx, a.vy]);
        step(agents, count, w, h, section, 1 / 60, speed);
        initial.forEach((a, id) => {
          const [px, py, vx, vy] = previous[id];
          assert.equal(agents[id], a);
          assert.equal(a.section, section);
          states.add(a.state);
          assert.ok(a.x >= 0 && a.x <= w && a.y >= 0 && a.y <= h);
          assert.ok(Math.hypot(a.x - px, a.y - py) < 17, "no teleport");
          assert.ok(Math.hypot(a.vx - vx, a.vy - vy) <= config.acceleration / 60 + 1e-6);
        });
      }
    };
    for (const section of ["home", "work", "recognition", "achievements", "about", "experience"]) run(section, 480, 400);
    const before = spread();
    run("contact", 720, 0);
    const clustered = spread();
    assert.ok(clustered < .15 && clustered < before);
    assert.ok(initial.every(a => a.state === "CLUSTERING"));
    run("experience", 1, -700);
    assert.ok(initial.every(a => a.state === "DISENGAGING"));
    run("work", 600, -400);
    assert.ok(spread() > clustered);
    assert.ok(states.has("ROAMING") && states.has("SEEKING"));
  });
}

test("resize preserves normalized positions and intentions", () => {
  const agents = createAgents(1440, 900);
  const before = structuredClone(agents);
  resizeAgents(agents, .5, 2);
  for (const a of agents) {
    assert.equal(a.x, before[a.id].x / 2);
    assert.equal(a.ty, before[a.id].ty * 2);
    assert.equal(a.seed, before[a.id].seed);
  }
});

test("contact gathering becomes visible within four seconds", () => {
  for (const [w, h, n, x, y] of [[1920, 1080, config.count, .88, .71], [375, 812, 5, .78, .71]]) {
    const agents = createAgents(w, h);
    const spread = () => agents.slice(0, n).reduce((sum, a) =>
      sum + Math.hypot(a.x / w - x, a.y / h - y), 0) / n;
    const before = spread();
    for (let i = 0; i < 240; i++) step(agents, n, w, h, "contact", 1 / 60);
    assert.ok(spread() < before / 3);
  }
});
