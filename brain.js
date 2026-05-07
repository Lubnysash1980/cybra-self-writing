import { Writer } from "./writer.js";

export class Brain {
  constructor() {
    this.writer = new Writer(".");
  }

  evolve() {
    const name = "Agent_" + Math.floor(Math.random() * 1000);
    this.writer.generateModule(name);
  }
}
