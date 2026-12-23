/** Measures how much too big Safari makes text sized in vw while zoomed in, and sets --zoom-fix to undo it (1 in other browsers). Runs before anything shows, and again on every zoom. */
const measure = `(() => {
  const sheet = new CSSStyleSheet();
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  const fix = () => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.cssText = "position:fixed;visibility:hidden;font-size:100vw";
    const ratio = innerWidth / parseFloat(getComputedStyle(probe).fontSize);
    probe.remove();
    sheet.replaceSync(":root { --zoom-fix: " + (Math.abs(ratio - 1) < 0.02 ? 1 : ratio) + "; }");
  };
  fix();
  addEventListener("resize", fix);
})()`;

export default function ZoomFix() {
  return <script dangerouslySetInnerHTML={{ __html: measure }} />;
}
