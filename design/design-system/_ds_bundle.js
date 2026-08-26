/* @ds-bundle: {"format":4,"namespace":"PortfolioDesignSystem_dd804a","components":[{"name":"ContactButton","sourcePath":"components/actions/ContactButton.jsx"},{"name":"PolaroidCard","sourcePath":"components/content/PolaroidCard.jsx"},{"name":"PortraitMorph","sourcePath":"components/content/PortraitMorph.jsx"},{"name":"ProjectCard","sourcePath":"components/content/ProjectCard.jsx"},{"name":"SectionHeading","sourcePath":"components/content/SectionHeading.jsx"},{"name":"StackChip","sourcePath":"components/content/StackChip.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"FramedCard","sourcePath":"components/core/FramedCard.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"ListRow","sourcePath":"components/core/ListRow.jsx"},{"name":"LogoTile","sourcePath":"components/core/LogoTile.jsx"},{"name":"Panel","sourcePath":"components/core/Panel.jsx"},{"name":"DottedPattern","sourcePath":"components/decor/DottedPattern.jsx"},{"name":"ShaderBackdrop","sourcePath":"components/decor/ShaderBackdrop.jsx"},{"name":"PillNav","sourcePath":"components/navigation/PillNav.jsx"},{"name":"SiteFrame","sourcePath":"components/navigation/SiteFrame.jsx"}],"sourceHashes":{"components/actions/ContactButton.jsx":"7d19557274dc","components/content/PolaroidCard.jsx":"6aa01adc025e","components/content/PortraitMorph.jsx":"42d6388c064b","components/content/ProjectCard.jsx":"4fa14e6421e9","components/content/SectionHeading.jsx":"d4e35ba8ab3e","components/content/StackChip.jsx":"e37d2010bb36","components/core/Button.jsx":"ebe3dc6fa94f","components/core/Chip.jsx":"db5d2f7b955c","components/core/FramedCard.jsx":"8af91edfe411","components/core/Icon.jsx":"8f3f2f01d58a","components/core/IconButton.jsx":"511504c02816","components/core/ListRow.jsx":"96240d77364c","components/core/LogoTile.jsx":"32c9b8e94688","components/core/Panel.jsx":"c830f8911610","components/decor/DottedPattern.jsx":"48fb14cc6c2d","components/decor/ShaderBackdrop.jsx":"0a2f65d7dd03","components/navigation/PillNav.jsx":"ba5f2b78a03c","components/navigation/SiteFrame.jsx":"b8631c358a10","ui_kits/portfolio/AboutScreen.jsx":"590ec68db921","ui_kits/portfolio/App.jsx":"86bb5fd1dd6b","ui_kits/portfolio/HomeScreen.jsx":"6d95241c3f9a","ui_kits/portfolio/ProjectsScreen.jsx":"1cc56d958c4b","ui_kits/portfolio/Shell.jsx":"4b329c911171","ui_kits/portfolio/data.js":"936001bbd1ee"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PortfolioDesignSystem_dd804a = window.PortfolioDesignSystem_dd804a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/PortraitMorph.jsx
try { (() => {
/** Two-image crossfade portrait that follows the cursor slightly. */
function PortraitMorph({
  src,
  hoverSrc,
  alt = "",
  magnetic = true,
  style
}) {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const [offset, setOffset] = React.useState({
    x: 0,
    y: 0
  });
  const onMove = e => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 14;
    setOffset({
      x: Math.max(-max, Math.min(max, dx * 0.08)),
      y: Math.max(-max, Math.min(max, dy * 0.08))
    });
  };
  const img = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "opacity var(--dur-swap) var(--ease-out-quint)"
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onPointerMove: onMove,
    onPointerEnter: () => setHover(true),
    onPointerLeave: () => {
      setHover(false);
      setOffset({
        x: 0,
        y: 0
      });
    },
    style: {
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: -16,
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${hover ? 1.04 : 1})`,
      transition: "transform var(--dur-collapse) var(--ease-out-quint)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      ...img,
      opacity: hover ? 0 : 1
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: hoverSrc || src,
    alt: "",
    "aria-hidden": "true",
    style: {
      ...img,
      opacity: hover ? 1 : 0
    }
  })));
}
Object.assign(__ds_scope, { PortraitMorph });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PortraitMorph.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHeading.jsx
try { (() => {
/** Centred serif headline + lead paragraph that opens a section. */
function SectionHeading({
  as = "h2",
  title,
  lead,
  size = "lg",
  align = "center",
  style
}) {
  const Tag = as;
  const sizes = {
    xl: "var(--text-display-xl)",
    lg: "var(--text-display-lg)",
    md: "var(--text-display-md)"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: align === "center" ? "center" : "flex-start",
      gap: "var(--space-5)",
      textAlign: align,
      ...style
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    style: {
      margin: 0,
      fontFamily: "var(--font-serif)",
      fontSize: sizes[size],
      fontWeight: "var(--weight-medium)",
      lineHeight: "var(--leading-tight)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "33ch",
      fontSize: "var(--text-lead)",
      lineHeight: "var(--leading-normal)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-65)"
    }
  }, lead) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/content/StackChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Brand-coloured tech chip with a white icon tile. */
function StackChip({
  label,
  slug,
  iconUrl,
  background = "#1f1f1f",
  color = "#ffffff",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      padding: "var(--space-1) var(--space-2) var(--space-1) var(--space-1)",
      background,
      color,
      borderRadius: "var(--radius-chip)",
      fontSize: "16px",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-tight)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      background: "rgba(255,255,255,0.95)",
      borderRadius: "var(--radius-icon)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: iconUrl || `https://cdn.simpleicons.org/${slug}`,
    alt: "",
    width: 20,
    height: 20,
    draggable: false,
    style: {
      width: 20,
      height: 20
    }
  })), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { StackChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StackChip.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Pill-shaped skill tag. */
function Chip({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      padding: "var(--space-2) var(--space-4)",
      background: "var(--background)",
      color: "var(--fg-85)",
      border: "1px solid var(--fg-8)",
      borderRadius: "var(--radius-full)",
      fontSize: "var(--text-ui)",
      letterSpacing: "var(--tracking-tight)",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/FramedCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Outer 32px card with a 6px gutter and a 26px-radius inner surface. */
function FramedCard({
  children,
  style,
  innerStyle,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      overflow: "hidden",
      background: "var(--background)",
      border: "1px solid var(--fg-8)",
      borderRadius: "var(--radius-3xl)",
      padding: "var(--space-1-5)",
      boxShadow: "var(--shadow-sm)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "var(--radius-2xl)",
      height: "100%",
      ...innerStyle
    }
  }, children));
}
Object.assign(__ds_scope, { FramedCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FramedCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CACHE = {};

/** Inlines a Lucide icon so it inherits currentColor. */
function Icon({
  name,
  size = 16,
  strokeWidth = 2,
  style,
  ...rest
}) {
  const [svg, setSvg] = React.useState(CACHE[name] || null);
  React.useEffect(() => {
    if (CACHE[name]) {
      setSvg(CACHE[name]);
      return;
    }
    let live = true;
    fetch(`https://unpkg.com/lucide-static@0.544.0/icons/${name}.svg`).then(r => r.ok ? r.text() : "").then(t => {
      CACHE[name] = t;
      if (live) setSvg(t);
    }).catch(() => {});
    return () => {
      live = false;
    };
  }, [name]);
  const markup = svg ? svg.replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`).replace(/stroke-width="2"/, `stroke-width="${strokeWidth}"`) : "";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      width: size,
      height: size,
      flexShrink: 0,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: markup
    }
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/ContactButton.jsx
try { (() => {
/** Primary button that reveals the email on hover and copies it on click. */
function ContactButton({
  email = "hello@example.com",
  label = "Contact",
  style
}) {
  const [open, setOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email).then(done, () => {});
      return;
    }
    done();
  };
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "focus-ring",
    onClick: copy,
    onMouseEnter: () => setOpen(true),
    onMouseLeave: () => setOpen(false),
    onFocus: () => setOpen(true),
    onBlur: () => setOpen(false),
    "aria-label": copied ? "Email copied" : open ? `Copy ${email}` : "Show email",
    style: {
      position: "relative",
      height: 44,
      padding: "0 var(--space-5)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-2)",
      cursor: "pointer",
      border: "none",
      borderRadius: "var(--radius-md)",
      background: "var(--foreground)",
      color: "var(--background)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-tight)",
      whiteSpace: "nowrap",
      transition: "width var(--dur-layout) var(--ease-out-quint)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      filter: "blur(0px)",
      transition: "filter var(--dur-swap) var(--ease-out-quint)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: open ? copied ? "check" : "copy" : "mail",
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, open ? email : label)));
}
Object.assign(__ds_scope, { ContactButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/ContactButton.jsx", error: String((e && e.message) || e) }); }

// components/content/ProjectCard.jsx
try { (() => {
/**
 * Dribbble-style project card: label header, zooming image, title, description, meta.
 * @startingPoint section="Content" subtitle="Project card with hover lift and image zoom" viewport="700x400"
 */
function ProjectCard({
  icon = "sparkles",
  label,
  title,
  description,
  meta,
  image,
  imageAlt = "",
  imageRatio = 1024 / 768,
  href,
  style
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: () => {
      if (href) window.open(href, "_blank", "noopener");
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      padding: 14,
      cursor: "pointer",
      background: "var(--background)",
      border: `1px solid ${hover ? "var(--fg-14)" : "var(--fg-8)"}`,
      borderRadius: "var(--radius-3xl)",
      transform: hover ? "translateY(var(--hover-lift))" : "translateY(0)",
      boxShadow: hover ? "var(--shadow-card-hover)" : "var(--shadow-card)",
      transition: "transform var(--dur-card) var(--ease-out-quint), box-shadow var(--dur-card) var(--ease-out-quint), border-color var(--dur-card) var(--ease-out-quint)",
      willChange: "transform",
      ...style
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2-5)",
      padding: "var(--space-2) var(--space-1) 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 32,
      height: 32,
      flexShrink: 0,
      border: "1px solid var(--fg-10)",
      borderRadius: "var(--radius-sm)",
      background: "var(--background)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      aspectRatio: String(imageRatio),
      overflow: "hidden",
      borderRadius: "var(--radius-lg)",
      background: "var(--fg-5)",
      boxShadow: "0 0 0 1px var(--fg-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      transform: hover ? "scale(var(--image-zoom))" : "scale(1)",
      transition: "transform var(--dur-zoom) var(--ease-out-quint)",
      willChange: "transform"
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  }) : null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10,
      padding: "0 var(--space-1) var(--space-1)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-title)",
      fontWeight: "var(--weight-medium)",
      lineHeight: "var(--leading-snug)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-ui)",
      lineHeight: 1.5,
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-65)"
    }
  }, description)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      padding: "0 var(--space-1) var(--space-2)",
      fontSize: "var(--text-2xs)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-50)"
    }
  }, meta));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BASE = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "var(--space-2)",
  cursor: "pointer",
  fontFamily: "var(--font-sans)",
  fontSize: "var(--text-sm)",
  fontWeight: "var(--weight-medium)",
  letterSpacing: "var(--tracking-tight)",
  borderRadius: "var(--radius-md)",
  whiteSpace: "nowrap",
  transition: "background-color var(--dur-base) var(--ease-out-quint), color var(--dur-base) var(--ease-out-quint), border-color var(--dur-base) var(--ease-out-quint)"
};

/**
 * @startingPoint section="Core" subtitle="Primary and secondary action buttons" viewport="700x160"
 */
function Button({
  variant = "primary",
  as = "button",
  icon,
  iconPosition = "end",
  disabled = false,
  children,
  style,
  ...rest
}) {
  const Tag = as;
  const [hover, setHover] = React.useState(false);
  const skin = variant === "primary" ? {
    height: 44,
    padding: "0 var(--space-5)",
    background: "var(--foreground)",
    color: "var(--background)",
    border: "none"
  } : {
    padding: "10px var(--space-5)",
    background: hover && !disabled ? "var(--fg-4)" : "var(--background)",
    color: "var(--foreground)",
    border: "1px solid var(--fg-5)",
    boxShadow: "var(--shadow-sm)"
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: "focus-ring",
    type: as === "button" ? "button" : undefined,
    disabled: as === "button" ? disabled : undefined,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      ...BASE,
      ...skin,
      opacity: disabled ? 0.4 : 1,
      pointerEvents: disabled ? "none" : undefined,
      ...style
    }
  }, rest), icon && iconPosition === "start" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  }) : null, /*#__PURE__*/React.createElement("span", null, children), icon && iconPosition === "end" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    style: {
      transform: hover ? "translateX(2px)" : "translateX(0)",
      transition: "transform var(--dur-base) var(--ease-out-quint)"
    }
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square hairline icon button — social links, reset, theme toggle. */
function IconButton({
  icon,
  imageSrc,
  label,
  size = 44,
  shape = "square",
  as = "button",
  style,
  ...rest
}) {
  const Tag = as;
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: "focus-ring",
    type: as === "button" ? "button" : undefined,
    "aria-label": label,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      cursor: "pointer",
      background: "var(--background)",
      color: hover ? "var(--foreground)" : "var(--fg-70)",
      border: `1px solid ${hover ? "var(--fg-15)" : "var(--fg-8)"}`,
      borderRadius: shape === "round" ? "var(--radius-full)" : "var(--radius-md)",
      transition: "color var(--dur-base) var(--ease-out-quint), border-color var(--dur-base) var(--ease-out-quint)",
      ...style
    }
  }, rest), imageSrc ? /*#__PURE__*/React.createElement("img", {
    src: imageSrc,
    alt: "",
    "aria-hidden": "true",
    width: 14,
    height: 14,
    style: {
      maxWidth: 14,
      maxHeight: 14,
      objectFit: "contain"
    }
  }) : /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16,
    strokeWidth: 2.5
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/ListRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** 64px row: logo tile + title + meta. Used by Experience and Education. */
function ListRow({
  leading,
  title,
  meta,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("li", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      minHeight: "var(--row-height)",
      padding: "var(--space-2)",
      background: "var(--background)",
      border: "1px solid var(--fg-5)",
      borderRadius: "var(--radius-xl)",
      listStyle: "none",
      ...style
    }
  }, rest), leading, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-row)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 2,
      fontSize: "var(--text-ui)",
      color: "var(--fg-65)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, meta)));
}
Object.assign(__ds_scope, { ListRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ListRow.jsx", error: String((e && e.message) || e) }); }

// components/core/LogoTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** 48px 14px-radius tile holding a company/school mark, or its initial. */
function LogoTile({
  label = "",
  slug,
  tone = "outline",
  brandColor,
  style,
  ...rest
}) {
  const filled = tone === "filled";
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 48,
      height: 48,
      flexShrink: 0,
      borderRadius: "var(--radius-chip)",
      background: filled ? brandColor || "#ffffff" : "transparent",
      border: filled ? "none" : "1px solid var(--fg-15)",
      boxShadow: filled ? "0 0 0 1px var(--fg-8)" : "none",
      ...style
    }
  }, rest), slug ? /*#__PURE__*/React.createElement("img", {
    src: `https://cdn.simpleicons.org/${slug}`,
    alt: "",
    width: 24,
    height: 24,
    draggable: false,
    style: {
      width: 24,
      height: 24
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-row)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "var(--tracking-tight)",
      color: filled ? "#fff" : "var(--fg-60)"
    }
  }, label.charAt(0)));
}
Object.assign(__ds_scope, { LogoTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/LogoTile.jsx", error: String((e && e.message) || e) }); }

// components/core/Panel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Tinted 32px-radius container that groups rows, chips or a physics area. */
function Panel({
  padding = "var(--space-4)",
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      background: "var(--surface-panel)",
      border: "1px solid var(--fg-5)",
      borderRadius: "var(--radius-3xl)",
      padding,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Panel.jsx", error: String((e && e.message) || e) }); }

// components/decor/DottedPattern.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Repeating 1px dot texture used as a neutral placeholder surface. */
function DottedPattern({
  size = 10,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      color: "var(--fg-15)",
      backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
      backgroundSize: `${size}px ${size}px`,
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { DottedPattern });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/decor/DottedPattern.jsx", error: String((e && e.message) || e) }); }

// components/content/PolaroidCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Tilted photo card with a thick light border; dotted texture stands in for empty photos. */
function PolaroidCard({
  rotate = -6,
  image,
  alt = "",
  style,
  ...rest
}) {
  const [offset, setOffset] = React.useState({
    x: 0,
    y: 0
  });
  const ref = React.useRef(null);
  const onMove = e => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const max = 18;
    setOffset({
      x: Math.max(-max, Math.min(max, dx * 0.25)),
      y: Math.max(-max, Math.min(max, dy * 0.25))
    });
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    onPointerMove: onMove,
    onPointerLeave: () => setOffset({
      x: 0,
      y: 0
    }),
    style: {
      position: "relative",
      flexShrink: 0,
      width: "clamp(6rem, 11vw, 9rem)",
      aspectRatio: "3 / 4",
      padding: 6,
      overflow: "hidden",
      background: "var(--background)",
      border: "6px solid var(--fg-15)",
      borderRadius: "var(--radius-lg)",
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotate}deg)`,
      transition: "transform var(--dur-collapse) var(--ease-out-quint)",
      ...style
    }
  }, rest), image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "var(--radius-md)",
      display: "block"
    }
  }) : /*#__PURE__*/React.createElement(__ds_scope.DottedPattern, {
    style: {
      width: "100%",
      height: "100%",
      borderRadius: "var(--radius-md)",
      overflow: "hidden"
    }
  }));
}
Object.assign(__ds_scope, { PolaroidCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PolaroidCard.jsx", error: String((e && e.message) || e) }); }

// components/decor/ShaderBackdrop.jsx
try { (() => {
const VS = "attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}";
const FS = `precision highp float;
uniform vec2 uR;uniform float uT;uniform vec2 uV;uniform float uS;uniform float uTw;uniform float uDe;uniform float uMs;uniform float uB;uniform int uIt;
uniform vec3 uColorLow;uniform vec3 uColorHigh;uniform vec3 uBgColor;uniform vec4 uFadeShape;
float h(vec2 p){return sin(p.x+sin(p.y+uT*uV.x))*sin(p.y*p.x*0.1+uT*uV.y);}
float fadeAlpha(float d){float t=clamp(1.0-d,0.0,1.0);return t*t*(3.0-2.0*t);}
void main(){
  vec2 frag=gl_FragCoord.xy/uR;vec2 p=frag-0.5;p.x*=uR.x/uR.y;p*=uS;
  float ms=uT*uMs*0.1;vec2 d=vec2(sin(ms),cos(ms))*0.1;float kt=uTw*0.01;float kd=1.0/uDe;
  vec2 e=vec2(0.05,0.);vec2 r=vec2(0.);
  for(int i=0;i<24;i++){if(i>=uIt)break;float a=h(p);float b=h(p+e.xy);float c=h(p+e.yx);vec2 q=vec2(b-a,c-a)*20.;p+=vec2(-q.y,q.x)*kt+q*kd+d;r=q;}
  float t=clamp(length(r)*0.5,0.0,1.0);vec3 col=mix(uColorLow,uColorHigh,t)*uB;
  vec2 ndc=vec2(frag.x,1.0-frag.y);float aspect=uR.x/uR.y;
  float dx=((ndc.x-uFadeShape.x)*aspect)/uFadeShape.z;float dy=(ndc.y-uFadeShape.y)/uFadeShape.w;
  float fa=fadeAlpha(sqrt(dx*dx+dy*dy));
  gl_FragColor=vec4(mix(uBgColor,col,fa),1.0);
}`;
const D = {
  flowSpeed: [0.1, 0.2],
  iterations: 14,
  scale: 6,
  brightness: 1,
  colorLowA: [0.18, 0.2, 0.3],
  colorHighA: [0.55, 0.38, 0.32],
  fadeRx: 1.4,
  fadeRy: 0.6,
  fadeCx: 0.5,
  fadeCy: 0.0
};
function readBg() {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--background").trim();
  const m = v.startsWith("#") ? v.slice(1) : null;
  if (m && m.length === 6) {
    const n = parseInt(m, 16);
    return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
  }
  return [1, 1, 1];
}

/** The signature WebGL flow-field backdrop. Falls back to a static gradient if WebGL/OGL is unavailable. */
function ShaderBackdrop({
  grayscale = true,
  opacity = 1,
  style,
  ...props
}) {
  const host = React.useRef(null);
  const cfg = React.useRef(props);
  React.useEffect(() => {
    cfg.current = props;
  });
  React.useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dispose = () => {};
    let cancelled = false;
    import("https://esm.sh/ogl@1.0.11").then(({
      Renderer,
      Program,
      Mesh,
      Triangle,
      Transform
    }) => {
      if (cancelled || !el) return;
      const r = new Renderer({
        dpr: Math.min(window.devicePixelRatio || 1, 1.25),
        alpha: false,
        antialias: false
      });
      const gl = r.gl;
      Object.assign(gl.canvas.style, {
        width: "100%",
        height: "100%",
        display: "block"
      });
      el.appendChild(gl.canvas);
      const p = new Program(gl, {
        vertex: VS,
        fragment: FS,
        uniforms: {
          uT: {
            value: 0
          },
          uR: {
            value: [1, 1]
          },
          uV: {
            value: [...D.flowSpeed]
          },
          uS: {
            value: D.scale
          },
          uTw: {
            value: 50
          },
          uDe: {
            value: 200
          },
          uMs: {
            value: 2.5
          },
          uB: {
            value: D.brightness
          },
          uIt: {
            value: D.iterations
          },
          uColorLow: {
            value: [...D.colorLowA]
          },
          uColorHigh: {
            value: [...D.colorHighA]
          },
          uBgColor: {
            value: readBg()
          },
          uFadeShape: {
            value: [D.fadeCx, D.fadeCy, D.fadeRx, D.fadeRy]
          }
        }
      });
      const mesh = new Mesh(gl, {
        geometry: new Triangle(gl),
        program: p
      });
      const scene = new Transform();
      mesh.setParent(scene);
      const resize = () => {
        r.setSize(el.clientWidth, el.clientHeight);
        p.uniforms.uR.value = [gl.drawingBufferWidth, gl.drawingBufferHeight];
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      let onScreen = true;
      const io = new IntersectionObserver(es => es.forEach(e => {
        onScreen = e.isIntersecting;
      }), {
        rootMargin: "100px"
      });
      io.observe(el);
      const mo = new MutationObserver(() => {
        p.uniforms.uBgColor.value = readBg();
      });
      mo.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class", "style", "data-theme"]
      });
      const t0 = performance.now();
      let raf = 0;
      const tick = () => {
        if (onScreen && document.visibilityState === "visible") {
          const c = cfg.current;
          p.uniforms.uT.value = (performance.now() - t0) / 1000;
          p.uniforms.uV.value = [...(c.flowSpeed || D.flowSpeed)];
          p.uniforms.uS.value = c.scale ?? D.scale;
          p.uniforms.uB.value = c.brightness ?? D.brightness;
          p.uniforms.uIt.value = c.iterations ?? D.iterations;
          r.render({
            scene
          });
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      dispose = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        mo.disconnect();
        if (gl.canvas.parentElement === el) el.removeChild(gl.canvas);
        gl.getExtension("WEBGL_lose_context") && gl.getExtension("WEBGL_lose_context").loseContext();
      };
    }).catch(() => {});
    return () => {
      cancelled = true;
      dispose();
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: host,
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      opacity,
      filter: grayscale ? "grayscale(1)" : "none",
      background: "radial-gradient(ellipse 140% 60% at 50% 0%, var(--shader-high) 0%, var(--shader-low) 45%, var(--background) 100%)",
      ...style
    }
  });
}
Object.assign(__ds_scope, { ShaderBackdrop });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/decor/ShaderBackdrop.jsx", error: String((e && e.message) || e) }); }

// components/navigation/PillNav.jsx
try { (() => {
/**
 * Fixed centred pill nav with a sliding active indicator and theme toggle.
 * @startingPoint section="Navigation" subtitle="Fixed pill nav with sliding indicator" viewport="700x120"
 */
function PillNav({
  items = [],
  activeHref,
  onNavigate,
  onToggleTheme,
  isDark = false,
  position = "fixed",
  style
}) {
  const listRef = React.useRef(null);
  const itemRefs = React.useRef([]);
  const [pill, setPill] = React.useState(null);
  const activeIndex = items.findIndex(i => i.href === activeHref);
  React.useLayoutEffect(() => {
    const list = listRef.current;
    const el = activeIndex >= 0 ? itemRefs.current[activeIndex] : null;
    if (!list || !el) {
      setPill(null);
      return;
    }
    const lr = list.getBoundingClientRect();
    const ir = el.getBoundingClientRect();
    setPill({
      x: ir.left - lr.left,
      width: ir.width
    });
  }, [activeIndex, items.length]);
  return /*#__PURE__*/React.createElement("nav", {
    "aria-label": "Primary",
    style: {
      position,
      left: position === "fixed" ? "50%" : undefined,
      top: position === "fixed" ? "var(--nav-offset)" : undefined,
      transform: position === "fixed" ? "translateX(-50%)" : undefined,
      zIndex: 50,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)",
      padding: "var(--space-1-5)",
      background: "var(--background)",
      border: "1px solid var(--fg-8)",
      borderRadius: "var(--radius-full)",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("ul", {
    ref: listRef,
    style: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-1)",
      margin: 0,
      padding: 0,
      listStyle: "none"
    }
  }, pill ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      transform: `translateX(${pill.x}px)`,
      width: pill.width,
      background: "var(--fg-5)",
      boxShadow: "0 0 0 1px var(--fg-8)",
      borderRadius: "var(--radius-full)",
      transition: "transform var(--dur-collapse) var(--spring-nav), width var(--dur-collapse) var(--spring-nav)"
    }
  }) : null, items.map((item, index) => {
    const isActive = index === activeIndex;
    return /*#__PURE__*/React.createElement("li", {
      key: item.href,
      ref: el => {
        itemRefs.current[index] = el;
      },
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("a", {
      className: "focus-ring",
      href: item.href,
      "aria-current": isActive ? "page" : undefined,
      onClick: e => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate(item.href);
        }
      },
      style: {
        position: "relative",
        zIndex: 10,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6px var(--space-4)",
        borderRadius: "var(--radius-full)",
        fontSize: "var(--text-sm)",
        fontWeight: "var(--weight-medium)",
        letterSpacing: "var(--tracking-tight)",
        cursor: "pointer",
        color: isActive ? "var(--foreground)" : "var(--fg-60)",
        transition: "color var(--dur-base) var(--ease-out-quint)"
      }
    }, item.label));
  })), onToggleTheme ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    label: isDark ? "Switch to light theme" : "Switch to dark theme",
    icon: isDark ? "sun" : "moon",
    size: 32,
    shape: "round",
    onClick: onToggleTheme,
    style: {
      border: "none",
      boxShadow: "0 0 0 1px var(--fg-8)",
      color: "var(--foreground)"
    }
  }) : null));
}
Object.assign(__ds_scope, { PillNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/PillNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFrame.jsx
try { (() => {
const CORNER = "M5.50871e-06 0C-0.00788227 37.3001 8.99616 50.0116 50 50H5.50871e-06V0Z";

/** Fixed top/left/right rails with two rounded top corner cutouts. Desktop only. */
function SiteFrame({
  inset = false
}) {
  const rail = {
    display: "block",
    position: inset ? "absolute" : "fixed",
    zIndex: 9999,
    pointerEvents: "none",
    backgroundColor: "var(--frame)"
  };
  const corner = {
    display: "block",
    position: inset ? "absolute" : "fixed",
    zIndex: 9998,
    pointerEvents: "none",
    color: "var(--frame)"
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      ...rail,
      top: 0,
      left: 0,
      right: 0,
      height: "var(--frame-rail)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      ...rail,
      top: 0,
      left: 0,
      bottom: 0,
      width: "var(--frame-rail)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      ...rail,
      top: 0,
      right: 0,
      bottom: 0,
      width: "var(--frame-rail)"
    }
  }), /*#__PURE__*/React.createElement("svg", {
    "aria-hidden": "true",
    width: "50",
    height: "50",
    viewBox: "0 0 50 50",
    fill: "none",
    style: {
      ...corner,
      top: "var(--frame-rail)",
      left: "var(--frame-rail)",
      transform: "rotate(90deg)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: CORNER,
    fill: "currentColor"
  })), /*#__PURE__*/React.createElement("svg", {
    "aria-hidden": "true",
    width: "50",
    height: "50",
    viewBox: "0 0 50 50",
    fill: "none",
    style: {
      ...corner,
      top: "var(--frame-rail)",
      right: "var(--frame-rail)",
      transform: "rotate(180deg)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: CORNER,
    fill: "currentColor"
  })));
}
Object.assign(__ds_scope, { SiteFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFrame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/AboutScreen.jsx
try { (() => {
const {
  Button,
  IconButton,
  Chip,
  Panel,
  ListRow,
  LogoTile,
  FramedCard,
  Icon,
  PillNav,
  SiteFrame,
  SectionHeading,
  ProjectCard,
  StackChip,
  PolaroidCard,
  PortraitMorph,
  ContactButton,
  DottedPattern,
  ShaderBackdrop
} = window.PortfolioDesignSystem_dd804a;
const ROTATES = [-8, 6, -4, 7, -6, 5];
function SectionBlock({
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--text-ui)",
      fontWeight: 600,
      letterSpacing: "var(--tracking-tight)"
    }
  }, title), children);
}
function AboutScreen() {
  const D = window.PortfolioData;
  const {
    ContactSection
  } = window;
  const [expanded, setExpanded] = React.useState(false);
  const shown = expanded ? D.experience : D.experience.slice(0, 3);
  const prose = {
    width: "100%",
    maxWidth: "var(--container-prose)",
    margin: "0 auto",
    padding: "0 var(--gutter-lg)"
  };
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      width: "100%",
      maxWidth: "var(--container-wide)",
      margin: "0 auto",
      paddingTop: 224
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "flex-start",
      gap: 6,
      padding: "0 var(--space-8)"
    }
  }, ROTATES.map((r, i) => /*#__PURE__*/React.createElement(PolaroidCard, {
    key: i,
    rotate: r
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...prose,
      paddingTop: 112,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 48,
      background: "var(--fg-1)",
      border: "1px solid var(--fg-5)",
      borderRadius: "var(--radius-3xl)"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-display-sm)",
      fontWeight: 500,
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Hello! I\u2019m ", /*#__PURE__*/React.createElement("span", {
    style: {
      borderBottom: "1px solid var(--fg-30)",
      paddingBottom: 2
    }
  }, "Josh Mercer"), "."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      display: "flex",
      flexDirection: "column",
      gap: 24,
      fontSize: "var(--text-body)",
      lineHeight: "var(--leading-prose)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-75)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "A ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600,
      color: "var(--foreground)"
    }
  }, "product designer and frontend engineer"), " passionate about building intuitive, human-centered digital experiences. With a background in ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600,
      color: "var(--foreground)"
    }
  }, "visual craft"), " and ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600,
      color: "var(--foreground)"
    }
  }, "interaction design"), ", I bring a unique blend of design thinking and technical execution to every project."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0
    }
  }, "My journey into design began when I realized how often good user experience was missing from powerful tools. That led me to embrace ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontWeight: 600,
      color: "var(--foreground)"
    }
  }, "user-centered design"), " as both a mindset and a craft, one that balances clarity, creativity, and functionality.")))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...prose,
      paddingBottom: 112
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement(SectionBlock, {
    title: "Experience"
  }, /*#__PURE__*/React.createElement(Panel, null, /*#__PURE__*/React.createElement("ul", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      margin: 0,
      padding: 0
    }
  }, shown.map(e => /*#__PURE__*/React.createElement(ListRow, {
    key: e.company + e.period,
    leading: /*#__PURE__*/React.createElement(LogoTile, {
      slug: e.slug,
      label: e.company,
      tone: "filled",
      brandColor: e.brand
    }),
    title: e.company,
    meta: /*#__PURE__*/React.createElement("span", null, e.role, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--fg-30)",
        margin: "0 8px"
      }
    }, "\u2022"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--fg-55)"
      }
    }, e.period))
  }))), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "focus-ring",
    onClick: () => setExpanded(v => !v),
    "aria-expanded": expanded,
    style: {
      display: "flex",
      width: "100%",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      marginTop: 16,
      padding: 0,
      border: "none",
      background: "transparent",
      cursor: "pointer",
      color: "var(--foreground)",
      font: "500 var(--text-ui) var(--font-sans)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, expanded ? "Show less" : "Show " + (D.experience.length - 3) + " more", /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      transform: expanded ? "rotate(180deg)" : "none",
      transition: "transform var(--dur-quick) var(--ease-out-quint)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 16
  }))))), /*#__PURE__*/React.createElement(SectionBlock, {
    title: "Education"
  }, /*#__PURE__*/React.createElement(Panel, null, /*#__PURE__*/React.createElement("ul", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      margin: 0,
      padding: 0
    }
  }, D.education.map(e => /*#__PURE__*/React.createElement(ListRow, {
    key: e.school,
    leading: /*#__PURE__*/React.createElement(LogoTile, {
      label: e.school
    }),
    title: e.school,
    meta: /*#__PURE__*/React.createElement("span", null, e.degree, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--fg-30)",
        margin: "0 8px"
      }
    }, "\u2022"), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--fg-55)"
      }
    }, e.period))
  }))))), /*#__PURE__*/React.createElement(SectionBlock, {
    title: "What I do"
  }, /*#__PURE__*/React.createElement(Panel, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12
    }
  }, D.skills.map(s => /*#__PURE__*/React.createElement(Chip, {
    key: s
  }, s))))), /*#__PURE__*/React.createElement(SectionBlock, {
    title: "Stack"
  }, /*#__PURE__*/React.createElement(Panel, {
    style: {
      minHeight: 176,
      display: "flex",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8
    }
  }, D.stack.map(c => /*#__PURE__*/React.createElement(StackChip, {
    key: c.label,
    label: c.label,
    slug: c.slug,
    iconUrl: c.iconUrl,
    background: c.bg,
    color: c.fg
  }))), /*#__PURE__*/React.createElement(IconButton, {
    label: "Reset stack",
    icon: "rotate-ccw",
    size: 36,
    style: {
      position: "absolute",
      top: 12,
      right: 12
    }
  }))))), /*#__PURE__*/React.createElement(ContactSection, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 64
    }
  }));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/App.jsx
try { (() => {
const {
  Button,
  IconButton,
  Chip,
  Panel,
  ListRow,
  LogoTile,
  FramedCard,
  Icon,
  PillNav,
  SiteFrame,
  SectionHeading,
  ProjectCard,
  StackChip,
  PolaroidCard,
  PortraitMorph,
  ContactButton,
  DottedPattern,
  ShaderBackdrop
} = window.PortfolioDesignSystem_dd804a;
function App() {
  const D = window.PortfolioData;
  const [route, setRoute] = React.useState("/");
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const navigate = href => {
    setRoute(href);
    window.scrollTo({
      top: 0
    });
  };
  const Screen = route === "/projects" ? window.ProjectsScreen : route === "/about" ? window.AboutScreen : window.HomeScreen;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SiteFrame, null), /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: "0 0 auto",
      height: 900,
      overflow: "hidden",
      zIndex: -10,
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement(ShaderBackdrop, {
    brightness: 3,
    iterations: 10,
    flowSpeed: [0, 0.1]
  })), /*#__PURE__*/React.createElement(PillNav, {
    items: D.nav,
    activeHref: route,
    onNavigate: navigate,
    isDark: dark,
    onToggleTheme: () => setDark(v => !v)
  }), /*#__PURE__*/React.createElement(Screen, {
    onNavigate: navigate
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/HomeScreen.jsx
try { (() => {
const {
  Button,
  IconButton,
  Chip,
  Panel,
  ListRow,
  LogoTile,
  FramedCard,
  Icon,
  PillNav,
  SiteFrame,
  SectionHeading,
  ProjectCard,
  StackChip,
  PolaroidCard,
  PortraitMorph,
  ContactButton,
  DottedPattern,
  ShaderBackdrop
} = window.PortfolioDesignSystem_dd804a;
function HomeScreen({
  onNavigate
}) {
  const D = window.PortfolioData;
  const {
    container,
    ContactSection
  } = window;
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...container,
      paddingTop: 224,
      paddingBottom: 128
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-8)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 20,
      fontWeight: 500,
      lineHeight: 1.2,
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Hey", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      margin: "0 2px"
    }
  }, "\uD83D\uDC4B"), ", I\u2019m Josh"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontSize: "clamp(var(--text-hero-sm), 5vw, var(--text-hero))",
      fontWeight: 500,
      lineHeight: "var(--leading-tight)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      whiteSpace: "nowrap"
    }
  }, "Design engineer &"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      whiteSpace: "nowrap"
    }
  }, "AI enthusiast")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      maxWidth: "34ch",
      fontSize: "var(--text-lead)",
      lineHeight: "var(--leading-normal)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-65)"
    }
  }, "Independent engineer focused on interfaces that feel calm, considered, and quietly fast."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "var(--space-3)",
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement(ContactButton, {
    email: D.email
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "arrow-right",
    onClick: () => onNavigate("/projects")
  }, "View My Work"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement(FramedCard, {
    style: {
      width: "100%",
      maxWidth: 420,
      aspectRatio: 1
    }
  }, /*#__PURE__*/React.createElement(PortraitMorph, {
    src: "../../assets/portrait-default.webp",
    hoverSrc: "../../assets/portrait-hover.webp",
    alt: "Josh portrait"
  }))))), /*#__PURE__*/React.createElement("section", {
    style: container
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      padding: "80px 0 56px"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: "My projects",
    lead: /*#__PURE__*/React.createElement(React.Fragment, null, "From playful experiments to thoughtful systems, a look at the work I\u2019m proud to have shipped.")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      columns: 2,
      columnGap: 28
    }
  }, D.projects.slice(0, 4).map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      breakInside: "avoid",
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(ProjectCard, p)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "arrow-right",
    onClick: () => onNavigate("/projects")
  }, "View all projects"))), /*#__PURE__*/React.createElement(ContactSection, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 64
    }
  }));
}
Object.assign(window, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/ProjectsScreen.jsx
try { (() => {
const {
  Button,
  IconButton,
  Chip,
  Panel,
  ListRow,
  LogoTile,
  FramedCard,
  Icon,
  PillNav,
  SiteFrame,
  SectionHeading,
  ProjectCard,
  StackChip,
  PolaroidCard,
  PortraitMorph,
  ContactButton,
  DottedPattern,
  ShaderBackdrop
} = window.PortfolioDesignSystem_dd804a;
function ProjectsScreen() {
  const D = window.PortfolioData;
  const {
    container,
    ContactSection
  } = window;
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...container,
      paddingTop: 240,
      paddingBottom: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    as: "h1",
    size: "xl",
    title: "My recent work",
    lead: /*#__PURE__*/React.createElement(React.Fragment, null, "Experiments, collaborations, and projects I\u2019m especially proud to have shipped.")
  }))), /*#__PURE__*/React.createElement("section", {
    style: container
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      columns: 2,
      columnGap: 28
    }
  }, D.projects.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      breakInside: "avoid",
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(ProjectCard, p))))), /*#__PURE__*/React.createElement(ContactSection, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 64
    }
  }));
}
Object.assign(window, {
  ProjectsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/ProjectsScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/Shell.jsx
try { (() => {
const {
  Button,
  IconButton,
  Chip,
  Panel,
  ListRow,
  LogoTile,
  FramedCard,
  Icon,
  PillNav,
  SiteFrame,
  SectionHeading,
  ProjectCard,
  StackChip,
  PolaroidCard,
  PortraitMorph,
  ContactButton,
  DottedPattern,
  ShaderBackdrop
} = window.PortfolioDesignSystem_dd804a;
const D = window.PortfolioData;
const container = {
  width: "100%",
  maxWidth: "var(--container)",
  margin: "0 auto",
  padding: "0 var(--gutter-lg)"
};
function ContactSection() {
  const mask = "radial-gradient(ellipse 90% 110% at 50% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 40%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0.15) 100%)";
  return /*#__PURE__*/React.createElement("section", {
    style: {
      ...container,
      margin: "80px auto"
    }
  }, /*#__PURE__*/React.createElement(FramedCard, null, /*#__PURE__*/React.createElement("div", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      inset: 0,
      opacity: 0.45,
      WebkitMaskImage: mask,
      maskImage: mask
    }
  }, /*#__PURE__*/React.createElement(ShaderBackdrop, {
    scale: 3,
    brightness: 3
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr",
      gap: "var(--space-6)",
      padding: "var(--space-6)",
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-serif)",
      fontSize: "var(--text-display-md)",
      fontWeight: 500,
      lineHeight: "var(--leading-tight)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, "Let\u2019s connect"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 var(--space-6)",
      maxWidth: "29ch",
      fontSize: "var(--text-lead)",
      lineHeight: "var(--leading-normal)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--fg-65)"
    }
  }, "I\u2019m always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Just reach out!"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(ContactButton, {
    email: D.email
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    icon: "arrow-right"
  }, "See projects"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "var(--space-6)",
      padding: "var(--space-8)",
      background: "var(--background)",
      border: "1px solid var(--fg-8)",
      borderRadius: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      opacity: 0.75
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    as: "a",
    href: "mailto:" + D.email,
    label: "Email",
    icon: "mail"
  }), /*#__PURE__*/React.createElement(IconButton, {
    as: "a",
    href: "https://www.linkedin.com",
    target: "_blank",
    rel: "noopener noreferrer",
    label: "LinkedIn",
    imageSrc: "../../assets/icons/linkedin.svg"
  }), /*#__PURE__*/React.createElement(IconButton, {
    as: "a",
    href: "https://x.com",
    target: "_blank",
    rel: "noopener noreferrer",
    label: "X",
    imageSrc: "../../assets/icons/x.svg"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 4,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-xs)",
      color: "var(--fg-70)"
    }
  }, "2026 \xA9 Built with Next.js"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--text-2xs)",
      color: "var(--fg-45)"
    }
  }, "By React Bits Pro"))))));
}
Object.assign(window, {
  container,
  ContactSection
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/Shell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/data.js
try { (() => {
window.PortfolioData = {
  email: "hello@example.com",
  nav: [{
    label: "Home",
    href: "/"
  }, {
    label: "Projects",
    href: "/projects"
  }, {
    label: "About",
    href: "/about"
  }],
  /* Project imagery is mockup-only, sourced from Dribbble in the template repo.
     Credit belongs to the original creators on dribbble.com. */
  projects: [{
    id: "loom",
    icon: "sparkles",
    label: "LOOM",
    title: "An AI writing companion that thinks alongside you, allowing you to capture ideas, edits, and drafts in one focused space.",
    description: "I designed Loom, a focused writing surface where ideas, edits, and drafts coexist without the chat clutter.",
    meta: "Design Engineer, 2024",
    imageRatio: 752 / 497,
    image: "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center"
  }, {
    id: "atlas",
    icon: "compass",
    label: "Atlas Studio",
    title: "A two week brand and product sprint for a creative studio.",
    description: "End to end identity, marketing site, and a small product surface designed to feel quietly confident across every touchpoint.",
    meta: "Product & Brand Designer, 2025",
    imageRatio: 1024 / 768,
    image: "https://cdn.dribbble.com/userupload/24599416/file/original-1ae5075dcd129aebb16bdbca24b41ac7.png?resize=1024x768&vertical=center"
  }, {
    id: "rhythm",
    icon: "line-chart",
    label: "Rhythm",
    title: "Calm analytics for indie founders.",
    description: "A weekly digest that turns raw product data into a simple narrative. Built so you can read it on a Sunday with coffee.",
    meta: "Founder & Designer, 2024",
    imageRatio: 1024 / 768,
    image: "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center"
  }, {
    id: "groove",
    icon: "wand-2",
    label: "Groove",
    title: "Reimagining the booking flow for a music school, asisting thousands of students in finding the right lessons.",
    description: "I led a redesign of the lesson booking experience, cutting drop off in half and making the schedule feel like a calendar people actually want to open.",
    meta: "Lead Designer, 2023",
    imageRatio: 1024 / 768,
    image: "https://cdn.dribbble.com/userupload/43955214/file/original-d4cde1de803e84b97d8892e3444c04b0.png?resize=1024x768&vertical=center"
  }, {
    id: "fieldnote",
    icon: "layers",
    label: "Fieldnote",
    title: "A pocket sized research tool for design teams that want to get out of their docs and into the world.",
    description: "Capture quotes, tag patterns, and synthesize themes in one place. The interface stays out of the way so the thinking can happen.",
    meta: "Design Engineer, 2024",
    imageRatio: 1024 / 768,
    image: "https://cdn.dribbble.com/userupload/30310902/file/original-621e7fe47be9d11ee14544456c693bec.png?resize=1024x768&vertical=center"
  }, {
    id: "talkback",
    icon: "bot",
    label: "Talkback",
    title: "A friendlier interface for talking to language models.",
    description: "An exploration of how AI chat could feel less like a terminal and more like a conversation with a curious friend.",
    meta: "Independent Project, 2025",
    imageRatio: 1024 / 768,
    image: "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center"
  }],
  experience: [{
    company: "Linear",
    role: "Senior Design Engineer",
    period: "Mar 2024 – Present",
    slug: "linear"
  }, {
    company: "Vercel",
    role: "Product Designer",
    period: "Aug 2022 – Feb 2024",
    slug: "vercel"
  }, {
    company: "Stripe",
    role: "Design Engineer",
    period: "Jun 2021 – Jul 2022",
    slug: "stripe"
  }, {
    company: "Figma",
    role: "UI Engineer",
    period: "Sep 2019 – May 2021",
    slug: "figma"
  }, {
    company: "Notion",
    role: "Product Designer",
    period: "Jan 2018 – Aug 2019",
    slug: "notion"
  }, {
    company: "Airbnb",
    role: "Design Intern",
    period: "May 2017 – Dec 2017",
    slug: "airbnb"
  }, {
    company: "Freelance",
    role: "Designer & Developer",
    period: "2015 – 2017",
    brand: "#0AE448"
  }],
  education: [{
    school: "Rhode Island School of Design",
    degree: "BFA, Graphic Design",
    period: "2013 – 2017"
  }, {
    school: "Stanford University",
    degree: "HCI Certificate, d.school",
    period: "2018"
  }, {
    school: "Bruno Simon's Three.js Journey",
    degree: "WebGL & Shaders",
    period: "2022"
  }],
  skills: ["UI/UX Design", "Design Systems", "Prototyping & Motion", "Frontend Development", "TypeScript & React", "Interaction Design", "Performance Tuning", "Accessibility", "Visual Identity"],
  stack: [{
    label: "Figma",
    slug: "figma",
    bg: "#1f1f1f",
    fg: "#ffffff",
    iconUrl: "https://svgl.app/library/figma.svg"
  }, {
    label: "React",
    slug: "react",
    bg: "#1FB6CB",
    fg: "#ffffff"
  }, {
    label: "Next.js",
    slug: "nextdotjs",
    bg: "#1f1f1f",
    fg: "#ffffff"
  }, {
    label: "TypeScript",
    slug: "typescript",
    bg: "#2F74C0",
    fg: "#ffffff"
  }, {
    label: "shadcn/ui",
    slug: "shadcnui",
    bg: "#5b54ff",
    fg: "#ffffff"
  }, {
    label: "Cursor",
    slug: "cursor",
    bg: "#111111",
    fg: "#ffffff"
  }, {
    label: "GSAP",
    slug: "gsap",
    bg: "#0AE448",
    fg: "#0a0a0a"
  }, {
    label: "GitHub",
    slug: "github",
    bg: "#181717",
    fg: "#ffffff"
  }, {
    label: "Vercel",
    slug: "vercel",
    bg: "#0a0a0a",
    fg: "#ffffff"
  }, {
    label: "Tailwind CSS",
    slug: "tailwindcss",
    bg: "#2BBCF5",
    fg: "#ffffff"
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/data.js", error: String((e && e.message) || e) }); }

__ds_ns.ContactButton = __ds_scope.ContactButton;

__ds_ns.PolaroidCard = __ds_scope.PolaroidCard;

__ds_ns.PortraitMorph = __ds_scope.PortraitMorph;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StackChip = __ds_scope.StackChip;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.FramedCard = __ds_scope.FramedCard;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.ListRow = __ds_scope.ListRow;

__ds_ns.LogoTile = __ds_scope.LogoTile;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.DottedPattern = __ds_scope.DottedPattern;

__ds_ns.ShaderBackdrop = __ds_scope.ShaderBackdrop;

__ds_ns.PillNav = __ds_scope.PillNav;

__ds_ns.SiteFrame = __ds_scope.SiteFrame;

})();
