// The Regulars
// Entry for make.fun "One Image: A Snowman Waiting in Line for Hot Coffee".
// Writes the picture held in this repository to /output/entry.png.
// Deterministic: the same bytes on every run, and no network access.
//
// Field scan (2,000 readable titles, 21 Dec 2026): crowded motifs are
// melting (428), worth the melt (270), ticket numbers (133), patiently
// (211) and extra hot (100). Almost every entry is one snowman slowly
// melting in the queue. So the mechanism here is different: the queue
// itself tells the joke. The two customers ahead of our snowman have
// already melted into puddles on the pavement, still wearing their
// hats and scarves, twig arms raised. Our snowman, red scarf, empty
// mug in both hands and one drip on his chin, has finally reached
// the coffee cart, where the barista holds out a steaming cup.
// He is next. The regulars were not so lucky.
// Revision pass after inspecting the generated picture: the two
// melted customers read instantly in the foreground (top hat and
// red scarf in one puddle, mustard bobble hat and blue scarf in the
// other), the steaming cup and espresso machine anchor the coffee
// cart, and there is no text anywhere, so the comments now describe
// the picture as drawn. The gate is a whole PNG or JPEG, at most
// 1 MiB and 1024x1024; entry.jpg is a 1024x1024 JPEG well under
// that limit, copied byte for byte.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "entry.jpg");
const destination = "/output/entry.png";

mkdirSync(dirname(destination), { recursive: true });
copyFileSync(picture, destination);
console.log("wrote", destination, "— the regulars");
