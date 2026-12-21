// Homepage build intro: cursors assemble the hero. CSS only (generated below), so it starts before the
// JavaScript loads and nothing flashes. Each piece is animated from the same points as the cursor that builds it.

export const BUILD_MS = 4400;
const CUT = "calc(17vh + 12.5vw)"; // the photo's top edge, as in HeroSection

// x and y ease differently, so every move bends into an arc and speeds up and slows down like a hand
const EASE_X = "cubic-bezier(0.55, 0.05, 0.2, 1)", EASE_Y = "cubic-bezier(0.25, 0.3, 0.45, 1)";

// [seconds, x in vw, y, click?]. Uneven gaps, overshoots and little corrections make it look human.
type Point = [t: number, x: number, y: string, click?: true];

// Where the cursor clicks to place each letter, then to color it in (out of order, like a person would)
const LETTER_X = [10, 23, 36, 49, 57, 64, 76, 89];
const placed: [k: number, t: number][] = [[0, 0.95], [1, 1.13], [2, 1.27], [3, 1.5], [5, 1.74], [6, 1.86], [7, 2.08]];
const colored: [k: number, t: number][] = [[5, 2.35], [7, 2.57], [6, 2.71], [3, 2.94], [2, 3.06], [0, 3.31], [1, 3.47]];
const Y = ["25vh", "29vh", "27vh", "31vh", "28vh", "24vh", "30vh", "26vh"];
// Arrive a beat early, click, rest a moment before the next letter
const hops = (list: [number, number][]): Point[] => list.flatMap(([k, t]): Point[] => [[t - 0.05, LETTER_X[k], Y[k]], [t, LETTER_X[k] + 0.3, Y[k], true]]);

const type = hops(placed), color = hops(colored);
const nav: Point[] = [[0.7, 2.6, "38px", true], [1.0, 31, "45px"], [1.12, 34, "41px"], [1.5, 80, "32px"], [1.62, 84, "37px"], [1.85, 97.5, "40px", true]];
const frame: Point[] = [[0.75, 4.4, CUT, true], [1.1, 52, "72vh"], [1.22, 56, "75vh"], [1.6, 99, "99vh"], [1.8, 100, "100vh", true]];
const photo: Point[] = [[1.9, 4.4, "78vh", true], [2.2, 29, "71vh"], [2.35, 33, "73vh"], [2.75, 85, "82vh"], [2.9, 88, "79vh"], [3.1, 100, "76vh", true]];
const caption: Point[] = [[3.2, 6.4, "94vh", true], [3.4, 17, "93vh"], [3.6, 26, "94.5vh", true]];
// Clicks into the tagline, then drifts off it while the words are typed
const copy: Point[] = [[1.5, 4, "calc(17vh - 1.8rem)", true], [1.75, 9, "calc(17vh + 3vh)"], [2.3, 10, "calc(17vh + 4vh)"], [2.8, 8.5, "calc(17vh + 3.5vh)"]];
const grid: Point[] = [[0.5, 48, "47vh"], [0.6, 47, "48vh", true], [0.85, 54, "55vh"], [1.0, 53, "54vh"]];

const paths: { from: [number, string]; to: [number, string]; points: Point[] }[] = [
  { from: [62, "-8vh"], to: [78, "-8vh"], points: grid },
  { from: [-6, "24vh"], to: [104, "16vh"], points: nav },
  { from: [-6, "88vh"], to: [106, "84vh"], points: frame },
  { from: [30, "-8vh"], to: [106, "40vh"], points: type },
  { from: [14, "108vh"], to: [106, "58vh"], points: photo },
  { from: [106, "8vh"], to: [-6, "44vh"], points: color },
  { from: [-6, "36vh"], to: [-6, "62vh"], points: copy },
  { from: [44, "108vh"], to: [38, "108vh"], points: caption },
];

const at = (t: number) => `${((t * 100000) / BUILD_MS).toFixed(2)}%`;
// Holds the first and last rows to the ends of the timeline (CSS would otherwise drift to the unanimated value)
const keyframes = (name: string, rows: [t: number, css: string][]) =>
  `@keyframes ${name}{${([[0, rows[0][1]], ...rows, [BUILD_MS / 1000, rows.at(-1)![1]]] as [number, string][]).map(([t, css]) => `${at(t)}{${css}}`).join("")}}`;
const END = BUILD_MS / 1000;

/** Sweeps a piece open along a cursor's drag; `inset` is how much of its right side is still hidden at x. */
const wipe = (name: string, points: Point[], inset: (x: number) => string) => keyframes(name, [
  [0, "clip-path:inset(0 100% 0 0)"],
  ...points.map(([t, x]): [number, string] => [t, `clip-path:inset(0 ${inset(x)} 0 0)`]),
  [points.at(-1)![0] + 0.05, "clip-path:inset(0)"], [END, "clip-path:inset(0)"],
]);

const run = (name: string, ease = EASE_X) => `animation:${name} ${BUILD_MS}ms ${ease} both`;
// Letters fade by color, not opacity: opacity gives each letter its own layer, cut off at its tightly
// letter-spaced box, which chipped the right side of the name
const ink = (alpha: number) => `color:rgb(var(--ink) / ${alpha})`;
// Typing in bursts: a few letters, a pause, a few more
const typed: [number, number][] = [[1.6, 0], [1.72, 9], [1.8, 12], [1.95, 12], [2.1, 30], [2.2, 33], [2.35, 33], [2.5, 52], [2.6, 59], [2.78, 59], [2.95, 81], [3.05, 88], [3.15, 100]];

const css = [
  ...paths.flatMap(({ from, to, points }, i) => {
    const start = Math.max(points[0][0] - 0.65, 0), last = points.at(-1)![0], end = Math.min(last + 0.75, END);
    const xs: [number, number][] = [[start, from[0]], ...points.map(([t, x]): [number, number] => [t, x]), [last + 0.12, points.at(-1)![1]], [end, to[0]]];
    const ys: [number, string][] = [[start, from[1]], ...points.map(([t, , y]): [number, string] => [t, y]), [last + 0.12, points.at(-1)![2]], [end, to[1]]];
    const clicks = points.filter(p => p[3]).flatMap(([t]): [number, string][] => [[t - 0.04, "scale:1"], [t, "scale:0.78"], [t + 0.06, "scale:1"]]);
    return [
      keyframes(`agent-x${i}`, xs.map(([t, x]) => [t, `transform:translateX(${x}vw)`])),
      keyframes(`agent-y${i}`, ys.map(([t, y]) => [t, `transform:translateY(${y})`])),
      keyframes(`agent-click${i}`, [[0, "scale:1"], ...clicks, [END, "scale:1"]]),
      `.agent${i}{${run(`agent-x${i}`)}}.agent${i}>span{${run(`agent-y${i}`, EASE_Y)}}.agent${i} svg{${run(`agent-click${i}`, "linear")}}`,
    ];
  }),

  // Dots appear on the Grid cursor's click
  `@keyframes build-grid{0%,${at(0.6)}{background-size:0 0}${at(0.601)},100%{background-size:36px 36px}}.hero-build{${run("build-grid", "step-end")}}`,

  wipe("build-nav", nav, x => `max(0px, calc(${100 - x}vw - 40px))`),
  `body:has(.hero-build) header>div:first-child{${run("build-nav")}}`,

  // The dashed frame's corner follows the cursor: right edge on x, bottom edge on y
  keyframes("frame-x", [[0, "right:95.6vw"], ...frame.map(([t, x]): [number, string] => [t, `right:${100 - x}vw`])]),
  keyframes("frame-y", [[0, `bottom:calc(100vh - ${CUT})`], ...frame.map(([t, , y]): [number, string] => [t, `bottom:calc(100vh - ${y})`])]),
  `.build-frame{animation:frame-x ${BUILD_MS}ms ${EASE_X} both,frame-y ${BUILD_MS}ms ${EASE_Y} both}`,

  wipe("build-photo", photo, x => `${100 - x}vw`),
  `.hero-build .build-photo{${run("build-photo")}}`,
  wipe("build-caption", caption, x => `${Math.max(0, Math.round(((26 - x) / 19.6) * 100))}%`),
  `.hero-build .build-caption{${run("build-caption")}}`,

  keyframes("build-copy", [[0, "clip-path:inset(0 100% 0 0)"], ...typed.map(([t, p]): [number, string] => [t, `clip-path:inset(0 ${100 - p}% 0 0)`]), [END, "clip-path:inset(0)"]]),
  `.hero-build .build-copy{${run("build-copy", "steps(4)")}}`,
  // The text caret rides the edge of the typed words, then goes once they're done
  keyframes("build-caret", [[0, "left:0;opacity:0"], [1.5, "left:0;opacity:0"], [1.51, "left:0;opacity:1"], ...typed.map(([t, p]): [number, string] => [t, `left:${p}%;opacity:1`]), [3.95, "left:100%;opacity:1"], [3.96, "left:100%;opacity:0"]]),
  `.hero-build .build-caret{display:block;animation:build-caret ${BUILD_MS}ms steps(4) both,caret-blink 0.7s step-end infinite}`,

  // Each letter lands as a ghost on the Type cursor's click and turns solid on the Color cursor's
  ...placed.map(([k, t]) => {
    const c = colored.find(([j]) => j === k)![1];
    return keyframes(`letter${k}`, [[0, ink(0)], [t, ink(0)], [t + 0.08, ink(0.18)], [c, ink(0.18)], [c + 0.12, ink(1)], [END, ink(1)]])
      + `.hero-build .build-letter:nth-child(${k + 1}){${run(`letter${k}`, "linear")}}`;
  }),
].join("\n");

// Every build cursor on the site takes the next [fill, outline] in turn, so each style is a quarter of them
const STYLES = [["#7EC8E3", "#181a18"], ["#ffffff", "#2A82A8"], ["#181a18", "#7EC8E3"], ["#2A82A8", "#ffffff"]];

export function AgentCursor({ turn }: { turn: number }) {
  const [fill, stroke] = STYLES[turn % STYLES.length];
  return (
    <svg viewBox="0 0 20 20" width="46" height="46"><path d="M2 1l5.5 16 2.6-6.4L17 8z" fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" /></svg>
  );
}

const cursor = (i: number) => (
  <span key={i} className={`agent agent${i}`}>
    <span className="block"><AgentCursor turn={i} /></span>
  </span>
);

export default function BuildIntro() {
  return (
    <>
      <style>{`@media (prefers-reduced-motion: no-preference) {${css}}`}</style>
      {/* Under the projects panel, so it slides over them; only the Nav cursor (1) sits above the navbar */}
      <div className="agents" aria-hidden="true">{paths.map((_, i) => i !== 1 && cursor(i))}</div>
      <div className="agents z-[60]!" aria-hidden="true">{cursor(1)}</div>
    </>
  );
}
