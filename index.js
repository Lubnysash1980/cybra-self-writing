import path from "node:path";
import { pathToFileURL } from "node:url";
import { Brain } from "./brain.js";
import { Writer } from "./writer.js";
import { Runtime } from "./runtime.js";

export { Brain, Writer, Runtime };

const isMain = process.argv[1]
    && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
    const runtime = new Runtime();
    runtime.start();

    const shutdown = () => {
        runtime.stop();
        process.exitCode = 0;
    };
    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
}
