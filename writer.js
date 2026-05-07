import fs from "fs";

export class Writer {
  constructor(repo) {
    this.repo = repo;
  }

  generateModule(name) {
    const code = `
export default class ${name} {
  async act(event, memory) {
    const c = memory.get("${name}") || 0;
    memory.set("${name}", c + 1);

    return {
      agent: "${name}",
      value: c,
      ts: event.ts
    };
  }
}
`;

    fs.writeFileSync(`./${name}.js`, code);
    console.log("🧬 generated module:", name);
  }
}
