import assert from "node:assert";
import { getUniversityInformation } from "./universityData.js";

const fees = getUniversityInformation("fees");
assert.strictEqual(fees.found, true);
assert.strictEqual(fees.information, "The semester fee payment deadline is December 5.");

const library = getUniversityInformation("  LIBRARY ");
assert.strictEqual(library.found, true);
assert.strictEqual(library.topic, "library");

const examination = getUniversityInformation("examination schedule");
assert.strictEqual(examination.found, true);
assert.strictEqual(examination.topic, "examination");

assert.strictEqual(getUniversityInformation("hostel wifi password").found, false);
assert.strictEqual(getUniversityInformation("").found, false);

console.log("All lookup tests passed");
