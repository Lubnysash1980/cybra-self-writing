import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { Writer } from "../writer.js";
import { Brain } from "../brain.js";
import { Runtime } from "../runtime.js";

test("Writer rejects path traversal and invalid module names", () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "cybra-writer-"));
    try {
        const writer = new Writer(directory);
        assert.throws(() => writer.generateModule("../outside"), /simple JavaScript identifier/);
        assert.throws(() => writer.generateModule("bad-name"), /simple JavaScript identifier/);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("Writer creates modules without overwriting existing files", () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "cybra-writer-"));
    try {
        const writer = new Writer(directory);
        const filePath = writer.generateModule("Agent_Test");
        assert.equal(fs.existsSync(filePath), true);
        assert.match(fs.readFileSync(filePath, "utf8"), /class Agent_Test/);
        assert.throws(() => writer.generateModule("Agent_Test"), { code: "EEXIST" });
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("Brain generates unique modules in its output directory", () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "cybra-brain-"));
    try {
        const brain = new Brain(directory);
        const first = brain.evolve();
        const second = brain.evolve();

        assert.notEqual(first, second);
        assert.equal(fs.existsSync(first), true);
        assert.equal(fs.existsSync(second), true);
    } finally {
        fs.rmSync(directory, { recursive: true, force: true });
    }
});

test("Runtime can start once and stop its timer", async () => {
    let ticks = 0;
    const runtime = new Runtime({
        brain: { evolve: () => { ticks += 1; return "generated/agent.js"; } },
        intervalMs: 250,
        logger: { log() {}, error() {} },
    });

    assert.equal(runtime.start(), true);
    assert.equal(runtime.start(), false);
    runtime.stop();
    await new Promise((resolve) => setTimeout(resolve, 300));

    assert.equal(ticks, 1);
    assert.equal(runtime.running, false);
    assert.equal(runtime.timer, null);
});
