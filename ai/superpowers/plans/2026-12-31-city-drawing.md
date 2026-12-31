# The city draws itself (MY-1060)

**Goal:** the skyline of `widgets/about` is drawn once as it comes on the screen, then its
windows slowly dim and light up. The finished city is the default, also without JavaScript.

- `about.constants.ts`: the bridge goes back over its arches instead of lifting the pen, so the
  line is one subpath and every browser dashes it the same way. The shape stays. The windows
  become five paths, each with its own delay.
- `lib/hooks/city-drawing.hook.ts` with one `IntersectionObserver`, used by the client
  `lib/components/city-stage`, which wraps the server SVG. A city that is on the screen at the
  first report is never hidden. One that is not waits, and is drawn once when 60 % of it shows.
- Animations are `--animate-city-*` tokens: Tailwind has classes for all of it, so no CSS
  module (`ai/rules/style.md`). The dash lives in the keyframes only, so it is gone after the
  end. Scroll-driven CSS is out: it ties the drawing to the scroll and Firefox lacks it.
- Timing of the mockup: line 3.6 s, floors 1.8 s from 2.4 s, windows and water fade in 0.9 s
  from 3.1 s. The windows dim only while the city is on the screen.
- Less motion: the global rule stops the animations, `motion-safe` keeps the city visible.

**Check:** the checks of `AGENTS.md`; frames at 0.3, 1, 2, 3 and 4.5 s in Chrome, WebKit and
Firefox; resize during and after; `document.getAnimations()` on and off the screen; reduced
motion; JavaScript off; 360, 768 and 1440 px in both themes.
