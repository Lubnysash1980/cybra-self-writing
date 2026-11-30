import { randomUUID } from "node:crypto";
import path from "node:path";
import { Writer } from "./writer.js";

export class Brain {
    constructor(outputDirectory = path.resolve("generated")) {
        this.writer = new Writer(outputDirectory);
    }

    evolve() {
        const name = `Agent_${randomUUID().replace(/-/g, "").slice(0, 12)}`;
        return this.writer.generateModule(name);
    }
}
