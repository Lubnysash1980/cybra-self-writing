import { Brain } from "./brain.js";

const brain = new Brain();

setInterval(() => {
  console.log("🧠 evolution tick");
  brain.evolve();
}, 5000);
