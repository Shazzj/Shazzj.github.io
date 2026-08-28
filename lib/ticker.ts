/**
 * One requestAnimationFrame loop for the whole page.
 *
 * Lenis wants a raf callback, the WebGL field wants a raf callback, and the
 * cursor wants to read the pointer store once per frame. Three loops would
 * mean three chances to drift out of step — the field's scroll offset lagging
 * the actual scroll by a frame is exactly the sort of thing nobody can name
 * but everybody can feel. So there is one loop, and everything subscribes.
 *
 * The loop only exists while something is subscribed, and stops itself when
 * the last subscriber leaves.
 */

export type TickFn = (delta: number, time: number) => void;

const subscribers = new Set<TickFn>();
let raf = 0;
let last = 0;

function frame(time: number) {
  raf = requestAnimationFrame(frame);
  // Clamped: a backgrounded tab or a long GC pause hands back a delta big
  // enough to blow the fluid solve apart.
  const delta = Math.min((time - last) / 1000, 1 / 30);
  last = time;
  for (const fn of subscribers) fn(delta, time);
}

export function onTick(fn: TickFn): () => void {
  subscribers.add(fn);
  if (subscribers.size === 1) {
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}
