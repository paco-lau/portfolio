/** Measures how much too big Safari makes text sized in vw while zoomed in, and sets --zoom-fix to undo it (1 in other browsers). Runs before anything shows, and again on every zoom.
 *  Also sets --phone-svh, the screen's height, on phones and tablets: some of their browsers change svh as the address bar slides away, which moved the home page's hero mid-scroll. This only changes when they're turned. */
const measure = `(() => {
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  let wide, tall = "", was;
  const fix = () => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.cssText = "position:fixed;visibility:hidden;font-size:100vw;height:100svh";
    const ratio = innerWidth / parseFloat(getComputedStyle(probe).fontSize);
    if (innerWidth !== wide) tall = innerWidth < 1024 && matchMedia("(pointer: coarse)").matches ? "--phone-svh: " + probe.offsetHeight + "px;" : "";
    wide = innerWidth;
    probe.remove();
    const now = ":root { --zoom-fix: " + (Math.abs(ratio - 1) < 0.02 ? 1 : ratio) + "; " + tall + " }";
    if (now !== was) sheet.replaceSync(was = now); // it restyles the whole page
  };
  fix();
  addEventListener("resize", fix);
})()`;

export default function ZoomFix() {
  return <script dangerouslySetInnerHTML={{ __html: measure }} />;
}
