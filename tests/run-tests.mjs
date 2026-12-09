import assert from "node:assert/strict";

// 1. Test Time utilities
import {
  timeToMinutes,
  normalizeTimeString,
  isEndTimeAfterStartTime,
} from "../lib/time.ts";

console.log("▶ Testing time utilities...");
assert.equal(timeToMinutes("00:00"), 0);
assert.equal(timeToMinutes("09:30"), 570);
assert.equal(timeToMinutes("14:15"), 855);
assert.equal(timeToMinutes("23:59"), 1439);


assert.equal(isEndTimeAfterStartTime("09:00", "10:30"), true);
assert.equal(isEndTimeAfterStartTime("10:30", "09:00"), false);
assert.equal(isEndTimeAfterStartTime("09:00", "09:00"), false);

assert.equal(normalizeTimeString("9"), "09:00");
assert.equal(normalizeTimeString("9am"), "09:00");
assert.equal(normalizeTimeString("9:30am"), "09:30");
assert.equal(normalizeTimeString("1:30pm"), "13:30");
assert.equal(normalizeTimeString("12pm"), "12:00");
assert.equal(normalizeTimeString("12am"), "00:00");
assert.equal(normalizeTimeString("14:00"), "14:00");
assert.equal(normalizeTimeString("9.30"), "09:30");
console.log("✓ Time utilities passed!");

// 2. Test Color utilities
import { getSubjectColor } from "../lib/colors.ts";

const darkColor = getSubjectColor("Calculus II", "dark", 0);
assert.ok(darkColor.startsWith("#"));
const lightColor = getSubjectColor("Calculus II", "light", 0);
assert.ok(lightColor.startsWith("#"));
console.log("✓ Color utilities passed!");
