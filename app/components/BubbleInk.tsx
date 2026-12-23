/** The rough edges of my speech bubbles (.speech in globals.css). Any page with a bubble needs this once */
export default function BubbleInk() {
  return <svg aria-hidden="true" className="absolute h-0 w-0">{[4, 5, 6].map(seed => <filter key={seed} id={`ink-bubble-${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed={seed} /><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G" /></filter>)}</svg>;
}
