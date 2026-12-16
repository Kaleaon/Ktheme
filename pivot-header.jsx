// pivot-header.jsx — PivotHeader: reusable Zune pivot header for the Tiles previews.
//
// Implements `tiles.pivot` in src/standards/layouts.v1.json, following the
// reference behaviour in docs/samples/zune-pivot.html (see also
// docs/metro-zune-study.md, "Pivot, not Panorama"):
//   - peer section labels, lowercase Segoe Light, the label itself is the control
//   - small static uppercase app title above the row; it never slides
//     (K22: full size renders the chrome at the 20-unit floor — appTitle,
//     lede, meta and step nav are 20 px — while the reference sample keeps
//     the original 13/17/16 values as the historical Zune record)
//   - colour-only selection: selected full foreground, unselected ~52% grey;
//     same size and weight, no underline, pill or bold
//   - the next label always peeks at the right edge; never all labels at once
//   - header row and content translate as one strip, 1:1, no parallax
//   - tap jumps directly to the tapped section; drag / arrow keys step one
//   - cyclical wrap (last wraps to first); settle 280 ms ease-out
//     cubic-bezier(0.1, 0.9, 0.2, 1) — motion.tokens.settle in
//     src/standards/layouts.v1.json (K21: this file's literals are pinned
//     to the contract by test, not re-timed); no bounce, no fade,
//     no size animation
//   - at most 5 sections; no horizontal-pan controls inside a section
//
// Loaded by Ktheme.html before preview-surface.jsx / ds-docs.jsx, which both
// consume it off window. Window-exports: PivotHeader, PIVOT_SECTIONS.
//
// Sizes: "full" is the phone-width surface; its chrome renders at the
// 20-unit typeScale floor (K22), so appTitle/lede/meta/stepNav run 20 px
// where the reference sample keeps 13/17/16 — the label row (44 px) and row
// text (21 px) already clear the floor. "compact" fits the Iconic row's
// Metro panel; "mini" fits the 110px design-system docs slot.
// All three keep the strip wider than the viewport so the peek holds.

const PIVOT_SECTIONS = [
  {
    id: "3d",
    lede: "the world, where you left it",
    rows: [
      ["resume in world", "last position"],
      ["landmarks", "6 saved"],
      ["home", "1 parcel"],
      ["camera", "free"],
    ],
  },
  {
    id: "chat",
    lede: "conversations around you",
    rows: [
      ["local chat", "3 talking"],
      ["friends im", "2 unread", "accent"],
      ["groups", "5 active"],
      ["notices", "1 new", "accent"],
    ],
  },
  {
    id: "radar",
    lede: "who and what is near — list only, tap a row for the full map",
    rows: [
      ["avatars nearby", "12"],
      ["friends nearby", "2"],
      ["nearest", "18 m"],
      ["objects", "36"],
    ],
  },
  {
    id: "people",
    lede: "friends, groups and requests",
    rows: [
      ["friends online", "12"],
      ["groups", "5"],
      ["requests", "1 new", "accent"],
      ["mute list", "3"],
    ],
  },
  {
    id: "inventory",
    lede: "everything you own",
    rows: [
      ["objects", "1,204"],
      ["clothing", "312"],
      ["outfits", "18 saved"],
      ["received", "4"],
    ],
  },
];

// Settle is motion.tokens.settle in src/standards/layouts.v1.json —
// 280 ms ease-out, ~200 ms on a fast flick. Keep these literals equal
// to the contract; src/standards/layouts.test.ts pins them (K21).
const PIVOT_SETTLE_MS = 280;
const PIVOT_SETTLE_EASE = "cubic-bezier(0.1, 0.9, 0.2, 1)";
const PIVOT_MAX_SECTIONS = 5; // tiles.pivot.maxSections

// Per-size geometry. Header type is sized so the five labels plus gaps stay
// wider than the viewport at that size — that is what keeps the next label
// peeking instead of the row collapsing into a tab bar.
const PIVOT_SIZES = {
  full: {
    padTop: 26,
    padBottom: 22,
    padLeft: 24,
    appTitle: 20,
    appTitleGap: 12,
    header: 44,
    headerGap: 30,
    headerPadBottom: 6,
    lede: 20,
    ledeGap: 16,
    row: 21,
    rowGap: 8,
    meta: 20,
    dragThreshold: 60,
    stepNav: true,
  },
  compact: {
    padTop: 12,
    padBottom: 10,
    padLeft: 12,
    appTitle: 10,
    appTitleGap: 6,
    header: 30,
    headerGap: 20,
    headerPadBottom: 4,
    lede: 11,
    ledeGap: 8,
    row: 13,
    rowGap: 4,
    meta: 11,
    dragThreshold: 40,
    stepNav: false,
  },
  mini: {
    padTop: 8,
    padBottom: 8,
    padLeft: 6,
    appTitle: 7,
    appTitleGap: 4,
    header: 13,
    headerGap: 9,
    headerPadBottom: 2,
    lede: 8,
    ledeGap: 6,
    row: 8,
    rowGap: 3,
    meta: 7,
    dragThreshold: 24,
    stepNav: false,
  },
};

function PivotHeader({
  sections = PIVOT_SECTIONS,
  appTitle = "Linkpoint",
  accent = "#F09609",
  size = "full",
  initialIndex = 0,
  onSectionChange,
}) {
  const s = PIVOT_SIZES[size] || PIVOT_SIZES.full;
  // tiles.pivot.maxSections: five is the ceiling — extra sections nest under
  // their group instead of joining the row.
  const secs = sections.slice(0, PIVOT_MAX_SECTIONS);
  const N = secs.length;

  const viewportRef = React.useRef(null);
  const labelRefs = React.useRef([]);
  const offsetsRef = React.useRef([]);
  const posRef = React.useRef(N + initialIndex);
  const dragRef = React.useRef(null);
  const suppressClickRef = React.useRef(false);
  const settleTimerRef = React.useRef(null);
  const [pos, setPos] = React.useState(N + initialIndex);
  const [dragDx, setDragDx] = React.useState(0);
  const [settling, setSettling] = React.useState(false);
  // Label offsets are read from the DOM after layout; this tick re-renders
  // once they exist so the strips land on the selected label.
  const [, setMeasuredTick] = React.useState(0);

  const active = ((pos % N) + N) % N;
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const measure = React.useCallback(() => {
    offsetsRef.current = labelRefs.current.map((el) =>
      el ? el.offsetLeft : 0,
    );
  }, []);

  React.useLayoutEffect(() => {
    measure();
    setMeasuredTick((t) => t + 1);
    const onResize = () => {
      measure();
      setMeasuredTick((t) => t + 1);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [measure, N]);

  React.useEffect(
    () => () => {
      if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    },
    [],
  );

  const headerX = -(offsetsRef.current[pos] || 0);
  const contentX = viewportRef.current
    ? -pos * viewportRef.current.clientWidth
    : 0;
  const anim = settling && !reducedMotion;

  const markSelected = (p) => {
    posRef.current = p;
    setPos(p);
    if (onSectionChange) onSectionChange(((p % N) + N) % N);
  };

  const normalise = () => {
    // After a wrap step the strip sits on an outer copy; shift back to the
    // middle copy of the same section with no transition.
    let p = posRef.current;
    if (p < N) p += N;
    else if (p >= 2 * N) p -= N;
    if (p !== posRef.current) {
      setSettling(false);
      markSelected(p);
    }
  };

  const settleTo = (target) => {
    if (settleTimerRef.current) window.clearTimeout(settleTimerRef.current);
    setSettling(true);
    setDragDx(0);
    markSelected(target);
    settleTimerRef.current = window.setTimeout(normalise, PIVOT_SETTLE_MS + 20);
  };

  const step = (dir) => settleTo(posRef.current + dir); // adjacent only, wraps
  const jumpTo = (i) => settleTo(N + i); // direct, any distance

  const onPointerDown = (e) => {
    dragRef.current = { x: e.clientX, dx: 0 };
    setSettling(false);
    if (e.currentTarget.setPointerCapture) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (err) {
        // Pointer capture is best-effort; drag still tracks via move/up.
      }
    }
  };
  const onPointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    dragRef.current.dx = dx;
    if (Math.abs(dx) > 4) suppressClickRef.current = true;
    setDragDx(dx);
  };
  const endDrag = () => {
    if (!dragRef.current) return;
    const dx = dragRef.current.dx;
    dragRef.current = null;
    if (dx <= -s.dragThreshold) step(1);
    else if (dx >= s.dragThreshold) step(-1);
    else settleTo(posRef.current);
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 50);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      jumpTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      jumpTo(N - 1);
    }
  };

  const grey = "rgba(255,255,255,.52)"; // unselected labels — tiles.pivot.selectedState
  const grey2 = "rgba(255,255,255,.62)"; // secondary text

  // Three copies of the label row (prev / current / next set) so the
  // cyclical wrap animates instead of jumping — same technique as the sample.
  const copies = [0, 1, 2];
  const fontStack = '"Segoe UI", "Segoe WP", -apple-system, Arial, sans-serif';

  return (
    <div
      style={{
        background: "#000000",
        color: "#FFFFFF",
        width: "100%",
        height: "100%",
        padding: `${s.padTop}px 0 ${s.padBottom}px ${s.padLeft}px`,
        overflow: "hidden",
        fontFamily: fontStack,
        fontWeight: 300,
      }}
    >
      {/* Static app title: identifies the app, never slides. */}
      <p
        style={{
          fontSize: s.appTitle,
          letterSpacing: ".32em",
          textTransform: "uppercase",
          color: "#FFFFFF",
          margin: `0 0 ${s.appTitleGap}px`,
          fontWeight: 400,
        }}
      >
        {appTitle}
      </p>
      <div
        ref={viewportRef}
        className="pv-viewport"
        tabIndex={0}
        role="region"
        aria-label={`${appTitle} sections. Use left and right arrow keys to move one section.`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        style={{ overflow: "hidden" }}
      >
        <div
          role="tablist"
          aria-label="Sections"
          style={{
            display: "flex",
            alignItems: "baseline",
            whiteSpace: "nowrap",
            willChange: "transform",
            touchAction: "pan-y",
            transform: `translateX(${headerX + dragDx}px)`,
            transition: anim
              ? `transform ${PIVOT_SETTLE_MS}ms ${PIVOT_SETTLE_EASE}`
              : "none",
          }}
        >
          {copies.flatMap((copy) =>
            secs.map((sec, i) => {
              const idx = copy * N + i;
              const selected = idx === pos;
              return (
                <button
                  key={`${copy}-${sec.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected ? "true" : "false"}
                  tabIndex={selected ? 0 : -1}
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (suppressClickRef.current) return;
                    jumpTo(i);
                  }}
                  style={{
                    appearance: "none",
                    background: "none",
                    border: 0,
                    margin: 0,
                    cursor: "pointer",
                    font: "inherit",
                    fontFamily: fontStack,
                    fontSize: s.header,
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: "-.01em",
                    textTransform: "lowercase",
                    // Colour-only selection: same size, same weight —
                    // no underline, no pill, no bold.
                    color: selected ? "#FFFFFF" : grey,
                    padding: `0 ${s.headerGap}px ${s.headerPadBottom}px 0`,
                  }}
                >
                  {sec.id}
                </button>
              );
            }),
          )}
        </div>
        <div
          style={{
            display: "flex",
            willChange: "transform",
            touchAction: "pan-y",
            transform: `translateX(${contentX + dragDx}px)`,
            transition: anim
              ? `transform ${PIVOT_SETTLE_MS}ms ${PIVOT_SETTLE_EASE}`
              : "none",
          }}
        >
          {copies.flatMap((copy) =>
            secs.map((sec, i) => {
              const idx = copy * N + i;
              const isActive = idx === pos;
              return (
                <section
                  key={`${copy}-${sec.id}`}
                  role="tabpanel"
                  aria-hidden={isActive ? "false" : "true"}
                  style={{
                    flex: "0 0 100%",
                    minWidth: 0,
                    paddingRight: s.padLeft,
                  }}
                >
                  <p
                    style={{
                      color: grey2,
                      fontSize: s.lede,
                      margin: `2px 0 ${s.ledeGap}px`,
                      lineHeight: 1.35,
                    }}
                  >
                    {sec.lede}
                  </p>
                  <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                    {sec.rows.map((r) => (
                      <li
                        key={r[0]}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          fontSize: s.row,
                          padding: `${s.rowGap}px 0`,
                        }}
                      >
                        <span>{r[0]}</span>
                        <span
                          style={{
                            color: r[2] === "accent" ? accent : grey2,
                            fontSize: s.meta,
                            paddingLeft: 16,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {r[1]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            }),
          )}
        </div>
      </div>
      {s.stepNav && (
        <div
          style={{
            display: "flex",
            gap: 34,
            marginTop: 20,
            paddingRight: s.padLeft,
          }}
        >
          <button
            type="button"
            onClick={() => step(-1)}
            style={{
              appearance: "none",
              background: "none",
              border: 0,
              margin: 0,
              cursor: "pointer",
              font: "inherit",
              fontFamily: fontStack,
              fontSize: 20,
              fontWeight: 300,
              textTransform: "lowercase",
              color: grey2,
              padding: "4px 0",
            }}
          >
            ‹ previous
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            style={{
              appearance: "none",
              background: "none",
              border: 0,
              margin: 0,
              cursor: "pointer",
              font: "inherit",
              fontFamily: fontStack,
              fontSize: 20,
              fontWeight: 300,
              textTransform: "lowercase",
              color: grey2,
              padding: "4px 0",
            }}
          >
            next ›
          </button>
        </div>
      )}
    </div>
  );
}

window.PivotHeader = PivotHeader;
window.PIVOT_SECTIONS = PIVOT_SECTIONS;
