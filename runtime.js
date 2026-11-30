import { Brain } from "./brain.js";

export class Runtime {
    constructor(options = {}) {
        this.brain = options.brain || new Brain(options.outputDirectory);
        this.intervalMs = Number(options.intervalMs || 5000);
        this.logger = options.logger || console;
        this.timer = null;
        this.running = false;

        if (!Number.isInteger(this.intervalMs) || this.intervalMs < 250 || this.intervalMs > 60000) {
            throw new RangeError("intervalMs must be between 250 and 60000");
        }
    }

    start() {
        if (this.running) return false;
        this.running = true;

        const tick = () => {
            if (!this.running) return;
            try {
                const filePath = this.brain.evolve();
                this.logger.log("Generated module:", filePath);
            } catch (error) {
                this.logger.error("Evolution tick failed:", error.message);
            }
        };

        tick();
        this.timer = setInterval(tick, this.intervalMs);
        return true;
    }

    stop() {
        if (!this.running) return false;
        this.running = false;
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        return true;
    }
}
