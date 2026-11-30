import fs from "node:fs";
import path from "node:path";

const MODULE_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;

export class Writer {
    constructor(outputDirectory = path.resolve("generated")) {
        this.outputDirectory = path.resolve(outputDirectory);
    }

    generateModule(name) {
        if (typeof name !== "string" || !MODULE_NAME_PATTERN.test(name)) {
            throw new TypeError("Module name must be a simple JavaScript identifier");
        }

        fs.mkdirSync(this.outputDirectory, { recursive: true });
        const filePath = path.resolve(this.outputDirectory, `${name}.js`);
        if (path.dirname(filePath) !== this.outputDirectory) {
            throw new Error("Generated module path escaped the output directory");
        }

        const code = `export default class ${name} {
    async act(event, memory) {
        const count = memory.get("${name}") || 0;
        memory.set("${name}", count + 1);

        return {
            agent: "${name}",
            value: count,
            ts: event.ts
        };
    }
}
`;

        // "wx" prevents accidental overwrites of existing source or generated modules.
        fs.writeFileSync(filePath, code, {
            encoding: "utf8",
            flag: "wx",
            mode: 0o600,
        });

        return filePath;
    }
}
