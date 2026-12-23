"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from "react";

/** A button that says what it is: in the `peek-note` inside it, on hover, on a tap or with the keyboard. (Phones have no hover, and iPhones don't focus a tapped button.)
 *  Tapping elsewhere or Escape closes the note */
export default function Peek(props: ComponentProps<"button">) {
  const me = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // Keeps the note on the screen, however near the edge the button is
  useLayoutEffect(() => {
    const note = me.current!.querySelector<HTMLElement>(".peek-note")!;
    note.style.transform = "";
    if (!open) return;
    const { left, right } = note.getBoundingClientRect();
    note.style.transform = `translateX(${Math.max(8 - left, Math.min(0, document.documentElement.clientWidth - 8 - right))}px)`;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !me.current!.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", away);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", away); };
  }, [open]);

  return <button ref={me} type="button" aria-expanded={open} onClick={() => setOpen(!open)} {...props} />;
}
