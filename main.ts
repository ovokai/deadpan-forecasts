// Deadpan Forecasts for Cities That Do Not Exist
// Writes one deadpan weather line for an invented city to /output/entry.txt.
// Node standard library only; no network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The forecast is assembled from its broadcast parts so each segment can be
// checked on its own: the city, the day, and the overnight turn. Joined, it
// is one line of at most 160 characters, read in the flat tone of a TV
// meteorologist who has seen all of this before.
const CITY = "Port Halloway";
const DAY = "sunny, high of 71, light winds";
const NIGHT =
  "clear and 48; the fog is running forty minutes late and has apologized to no one";

function buildForecast(city: string, day: string, night: string): string {
  return `${city}: ${day}. Tonight, ${night}.`;
}

const FORECAST: string = buildForecast(CITY, DAY, NIGHT);

const PRIMARY_PATH = "/output/entry.txt";
const FALLBACK_PATH = join(process.cwd(), "entry.txt");

// Write the line (plus a trailing newline) to the first path that accepts it.
// Returns the path actually written, or null when every target refused.
function writeForecast(targets: string[], line: string): string | null {
  for (const target of targets) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, line + "\n", "utf8");
      return target;
    } catch {
      // Fall through to the next candidate path.
    }
  }
  return null;
}

function main(): void {
  if (FORECAST.length > 160) {
    throw new Error(`forecast is ${FORECAST.length} characters; the cap is 160`);
  }
  const written = writeForecast([PRIMARY_PATH, FALLBACK_PATH], FORECAST);
  if (written === null) {
    throw new Error("could not write the forecast anywhere");
  }
  console.log(`forecast (${FORECAST.length} chars) written to ${written}`);
  console.log(FORECAST);
}

main();
