import { buildDev } from "./dev.js";
import { updateCounts, buildGrid } from "./design.js";

// dev page/section
buildDev();

// design page/section
updateCounts();
buildGrid("all");
