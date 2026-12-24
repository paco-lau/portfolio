const INKS = [["bubble", 0.03, 5, 2], ["name", 0.014, 18, 1]] as const; // how often the edge wavers, how far (px) and how roughly. In sRGB there's enough detail for big letters not to crack

/** Roughens drawn outlines: `ink` is for shapes (.inked: prints, notes, badges, books). The rest are the edges of my speech bubbles (.speech), button outlines (.cta-line) and name (.name-letter in globals.css). In the layout, so every page has it */
export default function BubbleInk() {
  return <svg aria-hidden="true" className="absolute h-0 w-0"><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="4" xChannelSelector="R" yChannelSelector="G" /></filter>{INKS.flatMap(([name, often, far, rough]) => [4, 5, 6].map(seed => <filter key={name + seed} id={`ink-${name}-${seed}`} y="-20%" height="140%" colorInterpolationFilters={name === "name" ? "sRGB" : undefined}><feTurbulence type="fractalNoise" baseFrequency={often} numOctaves={rough} seed={seed} /><feDisplacementMap in="SourceGraphic" scale={far} xChannelSelector="R" yChannelSelector="G" /></filter>))}</svg>;
}
