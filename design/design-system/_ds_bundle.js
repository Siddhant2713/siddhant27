/* @ds-bundle: {"format":4,"namespace":"Siddhant27DesignSystem_8f0d9d","components":[{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"Signature","sourcePath":"components/brand/Signature.jsx"},{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"TextLink","sourcePath":"components/buttons/TextLink.jsx"},{"name":"Blockquote","sourcePath":"components/cards/Blockquote.jsx"},{"name":"Milestone","sourcePath":"components/cards/Milestone.jsx"},{"name":"PostRow","sourcePath":"components/cards/PostRow.jsx"},{"name":"ProjectCard","sourcePath":"components/cards/ProjectCard.jsx"},{"name":"CodeBlock","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Kw","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Str","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Num","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Com","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Fn","sourcePath":"components/code/CodeBlock.jsx"},{"name":"Badge","sourcePath":"components/data-display/Badge.jsx"},{"name":"StatusDot","sourcePath":"components/data-display/StatusDot.jsx"},{"name":"Tag","sourcePath":"components/data-display/Tag.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"ErrorBox","sourcePath":"components/feedback/ErrorBox.jsx"},{"name":"Skeleton","sourcePath":"components/feedback/Skeleton.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Textarea","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"CommandPalette","sourcePath":"components/navigation/CommandPalette.jsx"},{"name":"Toc","sourcePath":"components/navigation/Toc.jsx"}],"sourceHashes":{"components/brand/Icon.jsx":"c440a554250f","components/brand/Signature.jsx":"e6003e27d775","components/buttons/Button.jsx":"1cfa6203a506","components/buttons/IconButton.jsx":"43ac2b743f17","components/buttons/TextLink.jsx":"e5b7dca30c20","components/cards/Blockquote.jsx":"e76f1a136438","components/cards/Milestone.jsx":"e23c2e122a80","components/cards/PostRow.jsx":"c8512ae31666","components/cards/ProjectCard.jsx":"b6202baad8f7","components/code/CodeBlock.jsx":"1ebf3ed32c02","components/data-display/Badge.jsx":"7e63e206ca05","components/data-display/StatusDot.jsx":"bd350c3af9e4","components/data-display/Tag.jsx":"109f6f88496c","components/feedback/EmptyState.jsx":"d22fb2bda441","components/feedback/ErrorBox.jsx":"c77f4205ce1d","components/feedback/Skeleton.jsx":"6a0cc5b0c432","components/feedback/Toast.jsx":"f3009ee3e732","components/forms/Checkbox.jsx":"792b8b1561ae","components/forms/Field.jsx":"0e7e329bb840","components/forms/Input.jsx":"f42f75fcd783","components/forms/Switch.jsx":"8ab58c4a1d6b","components/navigation/CommandPalette.jsx":"025272c6caf8","components/navigation/Toc.jsx":"9dd8c8aab777","ui_kits/personal-site/Admin.jsx":"27d5b77eefd8","ui_kits/personal-site/Home.jsx":"de228517e319","ui_kits/personal-site/Post.jsx":"cd4f889bdedb","ui_kits/personal-site/Projects.jsx":"e3b54a7daec5","ui_kits/personal-site/Shell.jsx":"d4b61a330308","ui_kits/personal-site/Writing.jsx":"bd22cf078b29","ui_kits/personal-site/app.jsx":"aa0b46433bae"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.Siddhant27DesignSystem_8f0d9d = window.Siddhant27DesignSystem_8f0d9d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — Lucide/Feather-style outline glyphs on a 24×24 grid.
 * stroke=currentColor, stroke-width=2, no fill — matching the source styleguide.
 * A small curated set covering the personal-site + admin surfaces.
 */
const PATHS = {
  search: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  sun: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
  })),
  moon: /*#__PURE__*/React.createElement("path", {
    d: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"
  }),
  plus: /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12h14"
  }),
  arrowRight: /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M13 6l6 6-6 6"
  }),
  arrowLeft: /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M11 18l-6-6 6-6"
  }),
  check: /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  }),
  x: /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }),
  edit: /*#__PURE__*/React.createElement("path", {
    d: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"
  }),
  trash: /*#__PURE__*/React.createElement("path", {
    d: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"
  }),
  external: /*#__PURE__*/React.createElement("path", {
    d: "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
  }),
  eye: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("path", {
    d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  github: /*#__PURE__*/React.createElement("path", {
    d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7A5.2 5.2 0 0 0 20 4.8 4.9 4.9 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A4.9 4.9 0 0 0 5 4.8a5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22"
  }),
  mail: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "18",
    height: "14",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m3 7 9 6 9-6"
  })),
  calendar: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "4",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 2v4M8 2v4M3 10h18"
  })),
  chevronRight: /*#__PURE__*/React.createElement("path", {
    d: "m9 6 6 6-6 6"
  }),
  menu: /*#__PURE__*/React.createElement("path", {
    d: "M4 6h16M4 12h16M4 18h16"
  })
};
function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 24 24",
    width: size,
    height: size,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    style: {
      display: "block",
      flex: "none",
      ...style
    }
  }, rest), PATHS[name] || null);
}
Icon.names = Object.keys(PATHS);
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/Signature.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Signature — the brand lockup. Sacramento "siddhant" + two-tone Fraunces-900 "27."
 * Also renders the compact 27 tile (favicon/avatar). Type-only mark; no drawn logo.
 */
function Signature({
  size = "md",
  tile = false,
  style,
  ...rest
}) {
  if (tile) {
    const px = {
      sm: 40,
      md: 56,
      lg: 72
    }[size] || 56;
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        width: px,
        height: px,
        borderRadius: px * 0.22,
        background: "var(--surface-raised)",
        border: "1px solid var(--border)",
        display: "grid",
        placeItems: "center",
        boxShadow: "var(--e1)",
        ...style
      }
    }, rest), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--serif)",
        fontWeight: 900,
        fontSize: px * 0.48,
        letterSpacing: "-0.04em"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent)"
      }
    }, "2"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text)"
      }
    }, "7"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent)"
      }
    }, ".")));
  }
  const cfg = {
    sm: {
      name: 26,
      m27: 12,
      gap: 5
    },
    md: {
      name: 32,
      m27: 15,
      gap: 7
    },
    lg: {
      name: 86,
      m27: 38,
      gap: 16
    }
  }[size] || {
    name: 32,
    m27: 15,
    gap: 7
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "baseline",
      gap: cfg.gap,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--script)",
      color: "var(--text)",
      lineHeight: 0.85,
      fontSize: cfg.name
    }
  }, "siddhant"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 900,
      letterSpacing: "-0.04em",
      lineHeight: 0.8,
      fontSize: cfg.m27
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "2"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text)"
    }
  }, "7"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, ".")));
}
Object.assign(__ds_scope, { Signature });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Signature.jsx", error: String((e && e.message) || e) }); }

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Button — the primary action control.
 * Variants: primary (ember fill), secondary (raised outline), ghost, danger.
 * Press = translateY(1px). Focus = 3px ember ring. Supports loading + icon.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  icon = null,
  type = "button",
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const sizes = {
    sm: {
      height: 32,
      padding: "0 12px",
      font: "0.82rem"
    },
    md: {
      height: 40,
      padding: "0 18px",
      font: "0.9rem"
    },
    lg: {
      height: 48,
      padding: "0 24px",
      font: "1rem"
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    fontFamily: "var(--sans)",
    fontWeight: 600,
    fontSize: s.font,
    height: s.height,
    padding: s.padding,
    borderRadius: "var(--r-md)",
    border: "1px solid transparent",
    cursor: disabled || loading ? "not-allowed" : "pointer",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    opacity: disabled ? 0.45 : 1,
    transform: press && !disabled ? "translateY(1px)" : "none",
    transition: "transform var(--dur-fast) var(--ease), box-shadow var(--dur-base) var(--ease), background var(--dur-base), border-color var(--dur-base), color var(--dur-base)",
    outline: "none",
    ...style
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--on-accent)",
      boxShadow: hover && !disabled ? "var(--e2)" : "none",
      filter: hover && !disabled ? "brightness(1.03)" : "none"
    },
    secondary: {
      background: "var(--surface-raised)",
      color: "var(--text)",
      borderColor: "var(--border-strong)",
      transform: hover && !press && !disabled ? "translateY(-1px)" : base.transform,
      boxShadow: hover && !disabled ? "var(--e1)" : "none"
    },
    ghost: {
      background: hover && !disabled ? "var(--accent-soft)" : "transparent",
      color: hover && !disabled ? "var(--accent-strong)" : "var(--text-secondary)"
    },
    danger: {
      background: hover && !disabled ? "var(--danger-soft)" : "transparent",
      color: "var(--danger)",
      borderColor: "var(--danger)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled || loading,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...variants[variant]
    }
  }, rest), loading && /*#__PURE__*/React.createElement(Spinner, null), !loading && icon, children);
}
function Spinner() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      border: "2px solid currentColor",
      borderRightColor: "transparent",
      borderRadius: "50%",
      animation: "sid-spin 0.7s linear infinite",
      display: "inline-block"
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes sid-spin{to{transform:rotate(360deg)}}`));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * IconButton — a square 36px control for a single glyph (theme toggle, search…).
 * Raised surface, hairline border, lifts on hover.
 */
function IconButton({
  name,
  label,
  size = 36,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-grid",
      placeItems: "center",
      width: size,
      height: size,
      borderRadius: "var(--r-md)",
      border: "1px solid",
      borderColor: hover ? "var(--border-strong)" : "var(--border)",
      background: "var(--surface-raised)",
      color: "var(--text)",
      cursor: "pointer",
      transform: hover ? "translateY(-1px)" : "none",
      boxShadow: hover ? "var(--e1)" : "none",
      transition: "all var(--dur-base) var(--ease)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: name,
    size: Math.round(size * 0.5)
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/TextLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * TextLink — inline text link with a left-to-right reveal underline, or an
 * arrow link ("all projects →") whose arrow nudges on hover.
 */
function TextLink({
  children,
  href = "#",
  arrow = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  if (arrow) {
    return /*#__PURE__*/React.createElement("a", _extends({
      href: href,
      onClick: onClick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        color: "var(--accent-strong)",
        fontWeight: 600,
        fontSize: "0.9rem",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        textDecoration: "none",
        ...style
      }
    }, rest), children, /*#__PURE__*/React.createElement("span", {
      style: {
        transform: hover ? "translateX(4px)" : "none",
        transition: "transform var(--dur-base) var(--ease)"
      }
    }, "\u2192"));
  }
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: "relative",
      color: "var(--accent-strong)",
      textDecoration: "none",
      ...style
    }
  }, rest), children, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      right: hover ? 0 : "100%",
      bottom: -2,
      height: 1.5,
      background: "var(--accent)",
      transition: "right var(--dur-slow) var(--ease)"
    }
  }));
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/cards/Blockquote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Blockquote — Fraunces pull quote with an ember left rule.
 */
function Blockquote({
  children,
  cite,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", {
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("blockquote", _extends({
    style: {
      fontFamily: "var(--serif)",
      fontSize: "1.4rem",
      lineHeight: 1.4,
      color: "var(--text)",
      margin: 0,
      paddingLeft: "var(--sp-5)",
      borderLeft: "3px solid var(--accent)",
      ...style
    }
  }, rest), children), cite && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.75rem",
      color: "var(--text-muted)",
      marginTop: "var(--sp-3)",
      paddingLeft: "var(--sp-5)"
    }
  }, "\u2014 ", cite));
}
Object.assign(__ds_scope, { Blockquote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Blockquote.jsx", error: String((e && e.message) || e) }); }

// components/cards/Milestone.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Milestone — a timeline entry: ember node with halo + connector line,
 * mono date and a title. Set `last` to drop the connector.
 */
function Milestone({
  date,
  children,
  last = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      gap: "var(--sp-4)",
      padding: "var(--sp-3) 0",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 12,
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 3,
      top: 6,
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "var(--accent)",
      boxShadow: "0 0 0 4px var(--accent-soft)"
    }
  }), !last && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 6.5,
      top: 14,
      bottom: -14,
      width: 1.5,
      background: "var(--border)"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.75rem",
      color: "var(--text-muted)"
    }
  }, date), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 500,
      color: "var(--text)",
      marginTop: 2
    }
  }, children)));
}
Object.assign(__ds_scope, { Milestone });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Milestone.jsx", error: String((e && e.message) || e) }); }

// components/cards/PostRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * PostRow — a dated writing-index row: mono date, title (turns ember on hover),
 * trailing type badge.
 */
function PostRow({
  date,
  title,
  badge,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--sp-4)",
      padding: "var(--sp-3) 0",
      borderBottom: "1px solid var(--border)",
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.78rem",
      color: "var(--text-muted)",
      width: 88,
      flex: "none"
    }
  }, date), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      color: hover ? "var(--accent-strong)" : "var(--text)",
      transition: "color var(--dur-base)"
    }
  }, title), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      flex: "none"
    }
  }, badge));
}
Object.assign(__ds_scope, { PostRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PostRow.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProjectCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * ProjectCard — a project tile with a radial-ember cover glyph, title, one-liner,
 * and a meta row (tags + status). Lifts on hover.
 */
function ProjectCard({
  title,
  glyph,
  oneliner,
  meta,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      border: "1px solid var(--border)",
      borderRadius: "var(--r-lg)",
      overflow: "hidden",
      background: "var(--surface-raised)",
      cursor: onClick ? "pointer" : "default",
      transform: hover ? "translateY(-2px)" : "none",
      boxShadow: hover ? "var(--e2)" : "var(--e1)",
      transition: "transform var(--dur-base) var(--ease), box-shadow var(--dur-base) var(--ease)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 132,
      background: "radial-gradient(circle at 30% 30%, var(--accent-soft), transparent 60%), var(--surface)",
      borderBottom: "1px solid var(--border)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--serif)",
      fontSize: "2rem",
      color: "var(--accent)"
    }
  }, glyph || (title ? title[0] : "·"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--sp-4)"
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "1.15rem",
      margin: 0,
      color: "var(--text)"
    }
  }, title), oneliner && /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      fontSize: "0.9rem",
      margin: "6px 0 var(--sp-3)",
      lineHeight: 1.5
    }
  }, oneliner), meta && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--sp-2)",
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, meta)));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/code/CodeBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * CodeBlock — warm-syntax code panel with a lang label and a copy button.
 * Pass pre-highlighted children (using the token spans) or plain code text.
 * Helper spans exported for the warm theme: Kw, Str, Num, Com, Fn.
 */
function CodeBlock({
  lang = "code",
  children,
  style,
  ...rest
}) {
  const [copied, setCopied] = useState(false);
  const copy = e => {
    const pre = e.currentTarget.closest("[data-codeblock]").querySelector("code");
    try {
      navigator.clipboard.writeText(pre.innerText);
      setCopied(true);
      setTimeout(() => setCopied(false), 900);
    } catch (_) {}
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    "data-codeblock": true,
    style: style
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.7rem",
      color: "var(--text-muted)",
      textTransform: "uppercase",
      letterSpacing: "0.06em"
    }
  }, lang), /*#__PURE__*/React.createElement("button", {
    onClick: copy,
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.7rem",
      color: copied ? "var(--accent-strong)" : "var(--text-secondary)",
      background: "var(--surface-raised)",
      border: "1px solid var(--border)",
      borderRadius: "var(--r-sm)",
      padding: "3px 8px",
      cursor: "pointer"
    }
  }, copied ? "copied ✓" : "copy")), /*#__PURE__*/React.createElement("pre", {
    style: {
      background: "var(--code-bg)",
      border: "1px solid var(--border)",
      borderRadius: "var(--r-md)",
      padding: "var(--sp-4)",
      overflow: "auto",
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("code", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.82rem",
      lineHeight: 1.7,
      color: "var(--code-fn)"
    }
  }, children)));
}
const Kw = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    color: "var(--code-kw)"
  }
}, children);
const Str = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    color: "var(--code-str)"
  }
}, children);
const Num = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    color: "var(--code-num)"
  }
}, children);
const Com = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    color: "var(--code-com)"
  }
}, children);
const Fn = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    color: "var(--code-fn)",
    fontWeight: 500
  }
}, children);
Object.assign(__ds_scope, { CodeBlock, Kw, Str, Num, Com, Fn });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/code/CodeBlock.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — pill status marker. draft (neutral), published (green), type (ember).
 */
function Badge({
  children,
  variant = "type",
  style,
  ...rest
}) {
  const styles = {
    draft: {
      background: "var(--surface)",
      color: "var(--text-muted)",
      border: "1px solid var(--border-strong)"
    },
    published: {
      background: "var(--success-soft)",
      color: "var(--success)"
    },
    type: {
      background: "var(--accent-soft)",
      color: "var(--accent-strong)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.68rem",
      padding: "3px 8px",
      borderRadius: "var(--r-full)",
      fontWeight: 500,
      display: "inline-block",
      ...styles[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/data-display/StatusDot.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatusDot — a labelled dot for project lifecycle.
 * shipped (green), wip (amber), archived (muted).
 */
function StatusDot({
  children,
  status = "shipped",
  style,
  ...rest
}) {
  const color = {
    shipped: "var(--success)",
    wip: "var(--warning)",
    archived: "var(--text-muted)"
  }[status];
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: "0.8rem",
      color: "var(--text-secondary)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: color,
      flex: "none"
    }
  }), children);
}
Object.assign(__ds_scope, { StatusDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/StatusDot.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
/**
 * Tag — mono chip for tech/topic labels. Variants: accent (default), plain,
 * and filter (togglable, ember when pressed).
 */
function Tag({
  children,
  variant = "accent",
  pressed,
  onClick,
  style,
  ...rest
}) {
  const isFilter = variant === "filter";
  const active = isFilter && pressed;
  const bg = {
    accent: "var(--accent-soft)",
    plain: "var(--surface)",
    filter: active ? "var(--accent)" : "var(--surface)"
  }[variant];
  const color = {
    accent: "var(--accent-strong)",
    plain: "var(--text-secondary)",
    filter: active ? "var(--on-accent)" : "var(--text-secondary)"
  }[variant];
  return /*#__PURE__*/React.createElement("span", _extends({
    role: isFilter ? "button" : undefined,
    "aria-pressed": isFilter ? !!pressed : undefined,
    onClick: onClick,
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.72rem",
      padding: "4px 9px",
      borderRadius: "var(--r-sm)",
      background: bg,
      color,
      border: "1px solid transparent",
      cursor: isFilter ? "pointer" : "default",
      display: "inline-block",
      transition: "background var(--dur-base), color var(--dur-base)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EmptyState — a dashed-border invitation to act. Title, muted line, and an action.
 */
function EmptyState({
  title,
  children,
  action,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: "center",
      padding: "var(--sp-7)",
      border: "1px dashed var(--border-strong)",
      borderRadius: "var(--r-lg)",
      color: "var(--text-secondary)",
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "1.2rem",
      margin: "0 0 6px",
      color: "var(--text)"
    }
  }, title), children && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 16px",
      color: "var(--text-muted)"
    }
  }, children), action);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ErrorBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ErrorBox — a danger-bordered message that says what happened and how to fix it.
 */
function ErrorBox({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "alert",
    style: {
      padding: "var(--sp-4)",
      border: "1px solid var(--danger)",
      background: "var(--danger-soft)",
      borderRadius: "var(--r-md)",
      color: "var(--text)",
      fontSize: "0.9rem",
      lineHeight: 1.5,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { ErrorBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ErrorBox.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Skeleton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Skeleton — shimmering placeholder block for loading states.
 * Size it with width/height (or style).
 */
function Skeleton({
  width = "100%",
  height = 14,
  radius = "var(--r-sm)",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width,
      height,
      borderRadius: radius,
      background: "linear-gradient(90deg, var(--surface), var(--surface-raised), var(--surface))",
      backgroundSize: "200% 100%",
      animation: "sid-shimmer 1.4s infinite",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, `@keyframes sid-shimmer{to{background-position:-200% 0}}`));
}
Object.assign(__ds_scope, { Skeleton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Skeleton.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toast — glass notification with a coloured left rule.
 * success (green), warn (amber), error (danger). Bold lead + muted detail.
 */
function Toast({
  title,
  children,
  variant = "success",
  style,
  ...rest
}) {
  const rule = {
    success: "var(--success)",
    warn: "var(--warning)",
    error: "var(--danger)"
  }[variant];
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--glass-bg)",
      backdropFilter: "var(--glass-blur)",
      WebkitBackdropFilter: "var(--glass-blur)",
      border: "1px solid var(--border)",
      borderLeft: `3px solid ${rule}`,
      borderRadius: "var(--r-md)",
      padding: "12px 16px",
      boxShadow: "var(--e2)",
      maxWidth: 360,
      fontSize: "0.88rem",
      color: "var(--text)",
      ...style
    }
  }, rest), title && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, title), children && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)"
    }
  }, children));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox — a labelled checkbox with the ember accent-color. */
function Checkbox({
  label,
  checked,
  onChange,
  id,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontSize: "0.9rem",
      color: "var(--text)",
      cursor: "pointer",
      marginBottom: "var(--sp-2)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    style: {
      width: 18,
      height: 18,
      accentColor: "var(--accent)",
      flex: "none"
    }
  }, rest)), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Field — label + control wrapper with hint and error states.
 * Wrap Input/Textarea/Select; pass error to turn the hint red.
 */
function Field({
  label,
  hint,
  error,
  htmlFor,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      marginBottom: "var(--sp-4)",
      maxWidth: 420,
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      display: "block",
      fontSize: "0.82rem",
      fontWeight: 600,
      marginBottom: 6,
      color: "var(--text)"
    }
  }, label), children, (hint || error) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "0.75rem",
      color: error ? "var(--danger)" : "var(--text-muted)",
      marginTop: 5
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const controlBase = {
  width: "100%",
  fontFamily: "var(--sans)",
  fontSize: "0.9rem",
  color: "var(--text)",
  background: "var(--surface-raised)",
  border: "1px solid var(--border-strong)",
  borderRadius: "var(--r-md)",
  padding: "10px 12px",
  transition: "border-color var(--dur-base), box-shadow var(--dur-base)",
  outline: "none",
  boxSizing: "border-box"
};
function focusRing(focus, error) {
  if (error) return {
    borderColor: "var(--danger)"
  };
  if (focus) return {
    borderColor: "var(--accent)",
    boxShadow: "0 0 0 3px var(--ring)"
  };
  return {};
}

/** Input — single-line text input. `mono` uses the mono face (for slugs, ids). */
function Input({
  mono = false,
  error = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  return /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlBase,
      fontFamily: mono ? "var(--mono)" : controlBase.fontFamily,
      ...focusRing(focus, error),
      ...style
    }
  }, rest));
}

/** Textarea — multi-line input. */
function Textarea({
  error = false,
  rows = 3,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  return /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlBase,
      resize: "vertical",
      lineHeight: 1.5,
      ...focusRing(focus, error),
      ...style
    }
  }, rest));
}

/** Select — native dropdown, styled to match. */
function Select({
  error = false,
  children,
  style,
  ...rest
}) {
  const [focus, setFocus] = useState(false);
  return /*#__PURE__*/React.createElement("select", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...controlBase,
      appearance: "none",
      cursor: "pointer",
      backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%238A8375' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "right 12px center",
      paddingRight: 34,
      ...focusRing(focus, error),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Input, Textarea, Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — a track toggle. Ember when on. Optional trailing label.
 */
function Switch({
  checked = false,
  onChange,
  label,
  id,
  style,
  ...rest
}) {
  const control = /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 42,
      height: 24,
      flex: "none",
      display: "inline-block"
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    style: {
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      inset: 0,
      background: checked ? "var(--accent)" : "var(--border-strong)",
      borderRadius: "var(--r-full)",
      transition: "background var(--dur-base)",
      cursor: "pointer"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      width: 18,
      height: 18,
      left: 3,
      top: 3,
      background: "var(--surface-raised)",
      borderRadius: "50%",
      boxShadow: "var(--e1)",
      transform: checked ? "translateX(18px)" : "none",
      transition: "transform var(--dur-base) var(--ease)",
      pointerEvents: "none"
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      fontSize: "0.9rem",
      color: "var(--text)",
      cursor: "pointer",
      ...style
    }
  }, control, label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/CommandPalette.jsx
try { (() => {
const {
  useState,
  useEffect,
  useRef
} = React;
/**
 * CommandPalette — the ⌘K glass overlay. Groups of items with an ember-highlighted
 * selection, keyboard nav, filter-as-you-type. Controlled via `open` / `onClose`.
 * groups: [{ label, items: [{ label, kind, onSelect }] }].
 */
function CommandPalette({
  open,
  onClose,
  placeholder = "search projects, posts, pages…",
  groups = []
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef(null);
  const flat = [];
  const rendered = groups.map(g => {
    const items = g.items.filter(it => it.label.toLowerCase().includes(q.toLowerCase()));
    items.forEach(it => flat.push(it));
    return {
      ...g,
      items
    };
  }).filter(g => g.items.length);
  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current && inputRef.current.focus(), 50);
    }
  }, [open]);
  if (!open) return null;
  const onKey = e => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel(s => Math.min(s + 1, flat.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel(s => Math.max(s - 1, 0));
    }
    if (e.key === "Enter" && flat[sel]) {
      flat[sel].onSelect && flat[sel].onSelect();
      onClose && onClose();
    }
    if (e.key === "Escape") onClose && onClose();
  };
  let idx = -1;
  return /*#__PURE__*/React.createElement("div", {
    onClick: e => e.target === e.currentTarget && onClose && onClose(),
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(20,17,13,0.35)",
      backdropFilter: "blur(2px)",
      WebkitBackdropFilter: "blur(2px)",
      zIndex: 70,
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      paddingTop: "14vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    onKeyDown: onKey,
    style: {
      width: "min(560px, 92vw)",
      background: "var(--glass-bg)",
      backdropFilter: "blur(20px) saturate(140%)",
      WebkitBackdropFilter: "blur(20px) saturate(140%)",
      border: "1px solid var(--glass-border)",
      borderRadius: "var(--r-lg)",
      boxShadow: "var(--e3)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    value: q,
    onChange: e => {
      setQ(e.target.value);
      setSel(0);
    },
    placeholder: placeholder,
    style: {
      width: "100%",
      border: 0,
      background: "transparent",
      padding: "16px 18px",
      fontSize: "1rem",
      color: "var(--text)",
      outline: "none",
      borderBottom: "1px solid var(--border)",
      fontFamily: "var(--sans)",
      boxSizing: "border-box"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 6,
      maxHeight: "50vh",
      overflow: "auto"
    }
  }, rendered.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.68rem",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      color: "var(--text-muted)",
      padding: "10px 18px 4px"
    }
  }, g.label), g.items.map(it => {
    idx++;
    const active = idx === sel;
    return /*#__PURE__*/React.createElement("div", {
      key: it.label,
      onMouseEnter: () => setSel(flat.indexOf(it)),
      onClick: () => {
        it.onSelect && it.onSelect();
        onClose && onClose();
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 18px",
        fontSize: "0.9rem",
        cursor: "pointer",
        background: active ? "var(--accent-soft)" : "transparent",
        color: active ? "var(--accent-strong)" : "var(--text)"
      }
    }, it.label, it.kind && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: "auto",
        fontFamily: "var(--mono)",
        fontSize: "0.72rem",
        padding: "4px 9px",
        borderRadius: "var(--r-sm)",
        background: "var(--surface)",
        color: "var(--text-secondary)"
      }
    }, it.kind));
  }))), !rendered.length && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px",
      color: "var(--text-muted)",
      fontSize: "0.9rem"
    }
  }, "no matches."))));
}
Object.assign(__ds_scope, { CommandPalette });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/CommandPalette.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Toc.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Toc — table of contents with an active-item ember rule.
 * items: [{ id, label }]. Pass activeId to mark the current section.
 */
function Toc({
  items = [],
  activeId,
  onSelect,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      borderLeft: "2px solid var(--border)",
      paddingLeft: "var(--sp-4)",
      ...style
    }
  }, rest), items.map(it => {
    const active = it.id === activeId;
    return /*#__PURE__*/React.createElement("a", {
      key: it.id,
      href: `#${it.id}`,
      onClick: onSelect ? e => {
        e.preventDefault();
        onSelect(it.id);
      } : undefined,
      style: {
        display: "block",
        color: active ? "var(--accent-strong)" : "var(--text-secondary)",
        fontSize: "0.88rem",
        padding: "5px 0 5px 16px",
        marginLeft: -18,
        borderLeft: "2px solid",
        borderLeftColor: active ? "var(--accent)" : "transparent",
        fontWeight: active ? 500 : 400,
        textDecoration: "none"
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Toc });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Toc.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Admin.jsx
try { (() => {
// Admin — the CMS post editor: form on the left, live preview + publish on the right.
const {
  Field,
  Input,
  Textarea,
  Select,
  Checkbox,
  Switch,
  Button,
  Toast,
  Badge: ABadge
} = window.Siddhant27DesignSystem_8f0d9d;
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function Admin() {
  const [title, setTitle] = React.useState("wiring gemma to run fully offline");
  const [slug, setSlug] = React.useState("wiring-gemma-offline");
  const [slugTouched, setSlugTouched] = React.useState(false);
  const [seo, setSeo] = React.useState("");
  const [type, setType] = React.useState("article");
  const [feature, setFeature] = React.useState(true);
  const [readingTime, setReadingTime] = React.useState(true);
  const [published, setPublished] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  React.useEffect(() => {
    if (!slugTouched) setSlug(slugify(title));
  }, [title, slugTouched]);
  const seoErr = seo.length > 0 && seo.length < 50;
  const fire = t => {
    setToast(t);
    clearTimeout(fire._t);
    fire._t = setTimeout(() => setToast(null), 2600);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 0 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "admin \xB7 editor"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(ABadge, {
    variant: published ? "published" : "draft"
  }, published ? "published" : "draft"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 40,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Field, {
    label: "Title"
  }, /*#__PURE__*/React.createElement(Input, {
    value: title,
    onChange: e => setTitle(e.target.value)
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Slug",
    hint: "auto-generated from title, editable"
  }, /*#__PURE__*/React.createElement(Input, {
    mono: true,
    value: slug,
    onChange: e => {
      setSlug(e.target.value);
      setSlugTouched(true);
    }
  })), /*#__PURE__*/React.createElement(Field, {
    label: "SEO description",
    error: seoErr ? "needs at least 50 characters for good SEO" : undefined,
    hint: !seoErr ? `${seo.length}/160` : undefined
  }, /*#__PURE__*/React.createElement(Textarea, {
    rows: 3,
    value: seo,
    error: seoErr,
    onChange: e => setSeo(e.target.value),
    placeholder: "one or two sentences for search + social cards"
  })), /*#__PURE__*/React.createElement(Field, {
    label: "Type"
  }, /*#__PURE__*/React.createElement(Select, {
    value: type,
    onChange: e => setType(e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: "article"
  }, "article"), /*#__PURE__*/React.createElement("option", {
    value: "note"
  }, "research-note"), /*#__PURE__*/React.createElement("option", {
    value: "experiment"
  }, "experiment"), /*#__PURE__*/React.createElement("option", {
    value: "til"
  }, "til"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    id: "feat",
    label: "feature on home",
    checked: feature,
    onChange: e => setFeature(e.target.checked)
  }), /*#__PURE__*/React.createElement(Checkbox, {
    id: "rt",
    label: "show reading time",
    checked: readingTime,
    onChange: e => setReadingTime(e.target.checked)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    id: "pub",
    label: "published",
    checked: published,
    onChange: e => setPublished(e.target.checked)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => {
      setPublished(true);
      fire({
        v: "success",
        t: "Published.",
        d: `"${slug}" is live.`
      });
    }
  }, "Publish"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => fire({
      v: "warn",
      t: "Draft saved.",
      d: "autosaved just now."
    })
  }, "Save draft"), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    onClick: () => fire({
      v: "error",
      t: "Discarded.",
      d: "changes rolled back."
    })
  }, "Discard"))), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "1px solid var(--border)",
      borderRadius: "var(--r-lg)",
      background: "var(--surface-raised)",
      padding: 28,
      position: "sticky",
      top: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.7rem",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      color: "var(--text-muted)",
      marginBottom: 16
    }
  }, "live preview"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.8rem",
      color: "var(--text-muted)"
    }
  }, "2026 \xB7 jun", readingTime ? " · 6 min read" : ""), /*#__PURE__*/React.createElement(ABadge, {
    variant: "type"
  }, type)), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "1.75rem",
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
      margin: 0,
      color: "var(--text)"
    }
  }, title || "untitled"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      fontSize: "1rem",
      lineHeight: 1.6,
      marginTop: 12
    }
  }, seo || "no description yet — the SEO field feeds this and the social card."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.78rem",
      color: "var(--text-muted)",
      marginTop: 16
    }
  }, "/writing/", slug || "…"))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      right: 24,
      bottom: 24,
      zIndex: 80
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    variant: toast.v,
    title: toast.t
  }, toast.d)));
}
Object.assign(window, {
  Admin
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Admin.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Home.jsx
try { (() => {
// Home — hero, featured projects, recent writing, now/milestones.
const {
  ProjectCard,
  PostRow,
  Milestone,
  Tag,
  Badge,
  StatusDot,
  TextLink,
  Button
} = window.Siddhant27DesignSystem_8f0d9d;
const HOME_PROJECTS = [{
  title: "SocraticAI",
  glyph: "S",
  oneliner: "offline on-device AI tutor — gemma running fully local, no backend.",
  stack: ["react-native", "llama.rn"],
  status: "shipped",
  label: "shipped"
}, {
  title: "Vortex",
  glyph: "V",
  oneliner: "local voice-controlled linux assistant — whisper + ollama + piper.",
  stack: ["python", "chromadb"],
  status: "wip",
  label: "in progress"
}, {
  title: "AyurGuide",
  glyph: "A",
  oneliner: "24-screen mobile LMS for traditional-medicine coursework.",
  stack: ["expo", "supabase"],
  status: "shipped",
  label: "shipped"
}];
const HOME_POSTS = [{
  date: "2026 · jun",
  title: "what i learned wiring gemma to run fully offline",
  kind: "article"
}, {
  date: "2026 · may",
  title: "race conditions, from first principles",
  kind: "note"
}, {
  date: "2026 · apr",
  title: "a tiny experiment with semaphores",
  kind: "experiment"
}];
function Home({
  onNav,
  onOpenPost
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "96px 0 48px"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "builder \xB7 new delhi"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "3.25rem",
      lineHeight: 1.05,
      letterSpacing: "-0.03em",
      margin: 0,
      maxWidth: "18ch"
    }
  }, "hey, i'm siddhant. i build things that run close to the metal."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      maxWidth: "60ch",
      fontSize: "1.1rem",
      lineHeight: 1.6,
      marginTop: 16
    }
  }, "on-device AI, local-first tools, and the occasional note on how it all fits together. currently making models run where the data lives \u2014 no backend, no round-trips."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: () => onNav("projects")
  }, "see projects"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    onClick: () => onNav("writing")
  }, "read writing"))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "48px 0",
      borderTop: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "selected work"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: 16
    }
  }, HOME_PROJECTS.map(p => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.title,
    title: p.title,
    glyph: p.glyph,
    oneliner: p.oneliner,
    onClick: () => onNav("projects"),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Tag, null, p.stack[0]), /*#__PURE__*/React.createElement(Tag, {
      variant: "plain"
    }, p.stack[1]), /*#__PURE__*/React.createElement(StatusDot, {
      status: p.status,
      style: {
        marginLeft: "auto"
      }
    }, p.label))
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "48px 0",
      borderTop: "1px solid var(--border)",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: 48,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "recent writing"), /*#__PURE__*/React.createElement("div", null, HOME_POSTS.map(p => /*#__PURE__*/React.createElement(PostRow, {
    key: p.title,
    date: p.date,
    title: p.title,
    onClick: () => onOpenPost(p),
    badge: /*#__PURE__*/React.createElement(Badge, {
      variant: "type"
    }, p.kind)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    arrow: true,
    onClick: e => {
      e.preventDefault();
      onNav("writing");
    }
  }, "all writing"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "now"), /*#__PURE__*/React.createElement(Milestone, {
    date: "jun 2026"
  }, "shipped AyurGuide \u2014 24-screen mobile LMS"), /*#__PURE__*/React.createElement(Milestone, {
    date: "mar 2026"
  }, "NVIDIA agentic AI hackathon \u2014 team OrchestrAI"), /*#__PURE__*/React.createElement(Milestone, {
    date: "jan 2026",
    last: true
  }, "started the offline-gemma experiments"))));
}
Object.assign(window, {
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Post.jsx
try { (() => {
// Post — long-form reader: sticky TOC, prose, pull quote, warm code block.
const {
  Toc,
  Blockquote,
  CodeBlock,
  Kw,
  Str,
  Num,
  Com,
  Fn,
  Badge: PBadge,
  TextLink
} = window.Siddhant27DesignSystem_8f0d9d;
function Post({
  post,
  onBack
}) {
  const [active, setActive] = React.useState("problem");
  const p = post || {
    date: "2026 · jun",
    title: "what i learned wiring gemma to run fully offline",
    kind: "article"
  };
  return /*#__PURE__*/React.createElement("article", {
    style: {
      padding: "56px 0 24px"
    }
  }, /*#__PURE__*/React.createElement(TextLink, {
    onClick: e => {
      e.preventDefault();
      onBack();
    }
  }, "\u2190 back to writing"), /*#__PURE__*/React.createElement("header", {
    style: {
      marginTop: 24,
      maxWidth: "68ch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "center",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--mono)",
      fontSize: "0.8125rem",
      color: "var(--text-muted)"
    }
  }, p.date, " \xB7 6 min read"), /*#__PURE__*/React.createElement(PBadge, {
    variant: "type"
  }, p.kind)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "2.75rem",
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
      margin: 0
    }
  }, p.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "180px 1fr",
      gap: 48,
      marginTop: 40,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      top: 88
    }
  }, /*#__PURE__*/React.createElement(Toc, {
    activeId: active,
    onSelect: setActive,
    items: [{
      id: "problem",
      label: "the problem"
    }, {
      id: "offline",
      label: "going fully offline"
    }, {
      id: "broke",
      label: "what broke"
    }, {
      id: "learnings",
      label: "learnings"
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "68ch",
      fontSize: "1.125rem",
      lineHeight: 1.7,
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, "the pitch was simple: an AI tutor that works on a phone with", " ", /*#__PURE__*/React.createElement("code", {
    style: inlineCode
  }, "airplane mode"), " on. no backend, no round-trips, no data leaving the device. the hard part is everything after \"simple\"."), /*#__PURE__*/React.createElement("p", null, "gemma is small enough to run locally, but \"runs locally\" and \"runs well on a mid-range android\" are different sentences. here's what the load path ended up looking like:"), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "28px 0"
    }
  }, /*#__PURE__*/React.createElement(CodeBlock, {
    lang: "typescript"
  }, /*#__PURE__*/React.createElement(Com, null, "// lazy-load the model, keep it warm across screens"), "\n", /*#__PURE__*/React.createElement(Kw, null, "export const"), " ", /*#__PURE__*/React.createElement(Fn, null, "loadModel"), " = ", /*#__PURE__*/React.createElement(Kw, null, "async"), " () => {\n", "  ", /*#__PURE__*/React.createElement(Kw, null, "const"), " ctx = ", /*#__PURE__*/React.createElement(Kw, null, "await"), " ", /*#__PURE__*/React.createElement(Fn, null, "initLlama"), "({\n", "    model: ", /*#__PURE__*/React.createElement(Str, null, "\"gemma-2b-it-q4.gguf\""), ",\n", "    n_ctx: ", /*#__PURE__*/React.createElement(Num, null, "2048"), ",\n", "  });\n", "  ", /*#__PURE__*/React.createElement(Kw, null, "return"), " ctx;\n};")), /*#__PURE__*/React.createElement("p", null, "the first build worked on my laptop and died on a real phone \u2014 thermal throttling, then an OOM. offline doesn't mean unconstrained; it means you own every byte."), /*#__PURE__*/React.createElement(Blockquote, {
    cite: "siddhant",
    style: {
      margin: "32px 0"
    }
  }, "build the depth first. the equity follows the skill, not the other way round."), /*#__PURE__*/React.createElement("p", null, "three things carried the most weight: quantizing hard, keeping the context warm between screens, and never blocking the UI thread on a token. the rest was patience."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginBottom: 0
    }
  }, "full writeup and the repo are on", " ", /*#__PURE__*/React.createElement(TextLink, {
    href: "#"
  }, "github"), " \u2014 it's all MIT."))));
}
const inlineCode = {
  fontFamily: "var(--mono)",
  fontSize: "0.85em",
  background: "var(--surface)",
  padding: "1px 6px",
  borderRadius: "var(--r-sm)",
  color: "var(--accent-strong)"
};
Object.assign(window, {
  Post
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Post.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Projects.jsx
try { (() => {
// Projects — filterable grid of project cards.
const {
  ProjectCard: PPCard,
  Tag: PjTag,
  StatusDot: PjStatus
} = window.Siddhant27DesignSystem_8f0d9d;
const PROJECTS = [{
  title: "SocraticAI",
  glyph: "S",
  oneliner: "offline on-device AI tutor — gemma running fully local, no backend.",
  stack: ["react-native", "llama.rn"],
  status: "shipped",
  label: "shipped"
}, {
  title: "Vortex",
  glyph: "V",
  oneliner: "local voice-controlled linux assistant — whisper + ollama + piper.",
  stack: ["python", "chromadb"],
  status: "wip",
  label: "in progress"
}, {
  title: "AyurGuide",
  glyph: "A",
  oneliner: "24-screen mobile LMS for traditional-medicine coursework.",
  stack: ["expo", "supabase"],
  status: "shipped",
  label: "shipped"
}, {
  title: "OrchestrAI",
  glyph: "O",
  oneliner: "agentic pipeline that routes tasks across local models.",
  stack: ["python", "langgraph"],
  status: "wip",
  label: "in progress"
}, {
  title: "piper-rn",
  glyph: "P",
  oneliner: "react-native bindings for the piper tts voices.",
  stack: ["c++", "jsi"],
  status: "archived",
  label: "archived"
}, {
  title: "warm-syntax",
  glyph: "W",
  oneliner: "the warm code theme powering this site's snippets.",
  stack: ["ts", "shiki"],
  status: "shipped",
  label: "shipped"
}];
function Projects({
  onOpen
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "72px 0 32px"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "projects"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "2.5rem",
      letterSpacing: "-0.02em",
      margin: 0
    }
  }, "things i've built."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      fontSize: "1.05rem",
      marginTop: 12,
      maxWidth: "58ch"
    }
  }, "mostly local-first and on-device. shipped, in progress, and a couple i've let rest.")), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 24,
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
      gap: 16
    }
  }, PROJECTS.map(p => /*#__PURE__*/React.createElement(PPCard, {
    key: p.title,
    title: p.title,
    glyph: p.glyph,
    oneliner: p.oneliner,
    onClick: onOpen,
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PjTag, null, p.stack[0]), /*#__PURE__*/React.createElement(PjTag, {
      variant: "plain"
    }, p.stack[1]), /*#__PURE__*/React.createElement(PjStatus, {
      status: p.status,
      style: {
        marginLeft: "auto"
      }
    }, p.label))
  }))));
}
Object.assign(window, {
  Projects
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Projects.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Shell.jsx
try { (() => {
// Shell — sticky glass nav (Signature + links + search + theme) and page frame.
// Shared via window for the other kit screens.
const {
  Signature,
  IconButton,
  Icon
} = window.Siddhant27DesignSystem_8f0d9d;
function useTheme() {
  const [theme, setTheme] = React.useState(() => document.documentElement.getAttribute("data-theme") || "light");
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return [theme, () => setTheme(t => t === "dark" ? "light" : "dark")];
}
function Shell({
  page,
  onNav,
  theme,
  onToggleTheme,
  onSearch,
  children
}) {
  const links = ["home", "writing", "projects", "now"];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: "100vh",
      background: "var(--bg)",
      color: "var(--text)"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: "var(--glass-bg)",
      backdropFilter: "var(--glass-blur)",
      WebkitBackdropFilter: "var(--glass-blur)",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1080,
      margin: "0 auto",
      padding: "12px 24px",
      display: "flex",
      alignItems: "center",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("home");
    },
    style: {
      textDecoration: "none"
    }
  }, /*#__PURE__*/React.createElement(Signature, {
    size: "md"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 16,
      marginLeft: "auto"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav(l);
    },
    style: {
      color: page === l ? "var(--text)" : "var(--text-secondary)",
      fontSize: "0.9rem",
      fontWeight: 500,
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement(IconButton, {
    name: "search",
    label: "Search (\u2318K)",
    onClick: onSearch
  }), /*#__PURE__*/React.createElement(IconButton, {
    name: theme === "dark" ? "sun" : "moon",
    label: "Toggle theme",
    onClick: onToggleTheme
  }))), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1080,
      margin: "0 auto",
      padding: "0 24px"
    }
  }, children), /*#__PURE__*/React.createElement("footer", {
    style: {
      maxWidth: 1080,
      margin: "48px auto 0",
      padding: "48px 24px",
      borderTop: "1px solid var(--border)",
      color: "var(--text-muted)",
      fontSize: "0.85rem"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--mono)"
    }
  }, "siddhant \xB7 27 \u2014 built in the open"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: "flex",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-secondary)",
      display: "inline-flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "github",
    size: 16
  }), " github"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--text-secondary)",
      display: "inline-flex",
      gap: 6,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mail",
    size: 16
  }), " email"))));
}

// section eyebrow — ember dot + mono label
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--mono)",
      fontSize: "0.75rem",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "var(--accent)",
      boxShadow: "0 0 0 4px var(--accent-soft)"
    }
  }), children);
}
Object.assign(window, {
  Shell,
  Eyebrow,
  useTheme
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/Writing.jsx
try { (() => {
// Writing — dated index with togglable tag filters.
const {
  PostRow,
  Badge,
  Tag: WTag
} = window.Siddhant27DesignSystem_8f0d9d;
const ALL_POSTS = [{
  date: "2026 · jun",
  title: "what i learned wiring gemma to run fully offline",
  kind: "article"
}, {
  date: "2026 · may",
  title: "race conditions, from first principles",
  kind: "note"
}, {
  date: "2026 · apr",
  title: "a tiny experiment with semaphores",
  kind: "experiment"
}, {
  date: "2026 · mar",
  title: "shipping a 24-screen app in a weekend",
  kind: "article"
}, {
  date: "2026 · feb",
  title: "til: piper voices are tiny and fast",
  kind: "til"
}, {
  date: "2026 · jan",
  title: "why i went local-first this year",
  kind: "note"
}];
const FILTERS = ["all", "article", "note", "experiment", "til"];
function Writing({
  onOpenPost
}) {
  const [filter, setFilter] = React.useState("all");
  const posts = ALL_POSTS.filter(p => filter === "all" || p.kind === filter);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "72px 0 32px"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "writing"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--serif)",
      fontWeight: 600,
      fontSize: "2.5rem",
      letterSpacing: "-0.02em",
      margin: 0
    }
  }, "notes, in reverse order."), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-secondary)",
      fontSize: "1.05rem",
      marginTop: 12,
      maxWidth: "58ch"
    }
  }, "things i figured out and wanted to write down. mostly on-device AI, concurrency, and shipping fast."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 24,
      flexWrap: "wrap"
    }
  }, FILTERS.map(f => /*#__PURE__*/React.createElement(WTag, {
    key: f,
    variant: "filter",
    pressed: filter === f,
    onClick: () => setFilter(f)
  }, f)))), /*#__PURE__*/React.createElement("section", {
    style: {
      paddingBottom: 24
    }
  }, posts.map(p => /*#__PURE__*/React.createElement(PostRow, {
    key: p.title,
    date: p.date,
    title: p.title,
    onClick: () => onOpenPost(p),
    badge: /*#__PURE__*/React.createElement(Badge, {
      variant: "type"
    }, p.kind)
  }))));
}
Object.assign(window, {
  Writing
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/Writing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/personal-site/app.jsx
try { (() => {
// App — routes screens, wires the ⌘K palette + theme toggle.
const {
  CommandPalette
} = window.Siddhant27DesignSystem_8f0d9d;
function App() {
  const [page, setPage] = React.useState("home");
  const [post, setPost] = React.useState(null);
  const [cmdk, setCmdk] = React.useState(false);
  const [theme, toggleTheme] = window.useTheme();
  React.useEffect(() => {
    const h = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdk(true);
      }
      if (e.key === "Escape") setCmdk(false);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  const openPost = p => {
    setPost(p);
    setPage("post");
    window.scrollTo(0, 0);
  };
  const nav = p => {
    setPage(p === "now" ? "home" : p);
    window.scrollTo(0, 0);
  };
  let screen;
  if (page === "home") screen = /*#__PURE__*/React.createElement(window.Home, {
    onNav: nav,
    onOpenPost: openPost
  });else if (page === "writing") screen = /*#__PURE__*/React.createElement(window.Writing, {
    onOpenPost: openPost
  });else if (page === "projects") screen = /*#__PURE__*/React.createElement(window.Projects, {
    onOpen: () => openPost(null)
  });else if (page === "post") screen = /*#__PURE__*/React.createElement(window.Post, {
    post: post,
    onBack: () => setPage("writing")
  });else if (page === "admin") screen = /*#__PURE__*/React.createElement(window.Admin, null);
  return /*#__PURE__*/React.createElement(window.Shell, {
    page: page,
    onNav: nav,
    theme: theme,
    onToggleTheme: toggleTheme,
    onSearch: () => setCmdk(true)
  }, screen, /*#__PURE__*/React.createElement(CommandPalette, {
    open: cmdk,
    onClose: () => setCmdk(false),
    groups: [{
      label: "jump to",
      items: [{
        label: "Home",
        kind: "page",
        onSelect: () => nav("home")
      }, {
        label: "Writing",
        kind: "page",
        onSelect: () => nav("writing")
      }, {
        label: "Projects",
        kind: "page",
        onSelect: () => nav("projects")
      }, {
        label: "Admin editor",
        kind: "page",
        onSelect: () => nav("admin")
      }]
    }, {
      label: "recent",
      items: [{
        label: "SocraticAI",
        kind: "project",
        onSelect: () => nav("projects")
      }, {
        label: "wiring gemma offline",
        kind: "post",
        onSelect: () => openPost(null)
      }]
    }]
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/personal-site/app.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Signature = __ds_scope.Signature;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Blockquote = __ds_scope.Blockquote;

__ds_ns.Milestone = __ds_scope.Milestone;

__ds_ns.PostRow = __ds_scope.PostRow;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.CodeBlock = __ds_scope.CodeBlock;

__ds_ns.Kw = __ds_scope.Kw;

__ds_ns.Str = __ds_scope.Str;

__ds_ns.Num = __ds_scope.Num;

__ds_ns.Com = __ds_scope.Com;

__ds_ns.Fn = __ds_scope.Fn;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.StatusDot = __ds_scope.StatusDot;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.ErrorBox = __ds_scope.ErrorBox;

__ds_ns.Skeleton = __ds_scope.Skeleton;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.CommandPalette = __ds_scope.CommandPalette;

__ds_ns.Toc = __ds_scope.Toc;

})();
