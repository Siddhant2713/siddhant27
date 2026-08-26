// The 10px page-coloured frame on the top, left and right edges with two 50px
// rounded corner cutouts. The bottom edge stays open. Hidden below 850px
// (design/design-system/readme.md §Spacing and layout).
const CORNER =
  "M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z";

export function SiteFrame() {
  return (
    <>
      <div
        aria-hidden="true"
        className="siteframe-rail"
        style={{ top: 0, left: 0, right: 0, height: "var(--frame-rail)" }}
      />
      <div
        aria-hidden="true"
        className="siteframe-rail"
        style={{ top: 0, left: 0, bottom: 0, width: "var(--frame-rail)" }}
      />
      <div
        aria-hidden="true"
        className="siteframe-rail"
        style={{ top: 0, right: 0, bottom: 0, width: "var(--frame-rail)" }}
      />
      <svg
        aria-hidden="true"
        width="50"
        height="50"
        viewBox="0 0 50 50"
        fill="none"
        className="siteframe-corner"
        style={{
          top: "var(--frame-rail)",
          left: "var(--frame-rail)",
          transform: "rotate(90deg)",
        }}
      >
        <path d={CORNER} fill="currentColor" />
      </svg>
      <svg
        aria-hidden="true"
        width="50"
        height="50"
        viewBox="0 0 50 50"
        fill="none"
        className="siteframe-corner"
        style={{
          top: "var(--frame-rail)",
          right: "var(--frame-rail)",
          transform: "rotate(180deg)",
        }}
      >
        <path d={CORNER} fill="currentColor" />
      </svg>
    </>
  );
}
