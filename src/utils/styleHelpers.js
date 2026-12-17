const isPlainObject = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

/**
 * Read a nested value. getIn(styles, ['cta', 'radius', 'topLeft'])
 * @param {object} object
 * @param {(string|number)[]} path
 */
export const getIn = (object, path) =>
  path.reduce((current, key) => (current == null ? undefined : current[key]), object)

/**
 * Immutable nested write: copies only the objects along `path`, so unrelated
 * branches keep their identity and their subscribers do not re-render.
 * @param {object} object
 * @param {(string|number)[]} path
 * @param {*} value
 */
export const setIn = (object, path, value) => {
  if (path.length === 0) return value
  const [key, ...rest] = path
  const base = Array.isArray(object) ? [...object] : { ...object }
  base[key] = setIn(object?.[key], rest, value)
  return base
}

/**
 * Merge `override` onto `base`. Plain objects merge recursively; arrays and
 * primitives from `override` replace. Used so old saved data still gains any
 * fields added in later versions.
 */
export const deepMerge = (base, override) => {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override === undefined ? base : override
  }
  const result = { ...base }
  for (const key of Object.keys(override)) {
    result[key] = deepMerge(base[key], override[key])
  }
  return result
}

/**
 * Bold rule: when Bold is on it always renders at 700, otherwise the chosen
 * font weight is used. The weight select is disabled while Bold is on.
 * @param {{ bold?: boolean, fontWeight?: number }} style
 */
export const effectiveFontWeight = (style) =>
  style.bold ? 700 : (style.fontWeight ?? 400)

export const SPACING_KEYS = ['top', 'right', 'bottom', 'left']
export const CORNER_KEYS = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft']
export const JUSTIFY = { left: 'flex-start', center: 'center', right: 'flex-end' }

export const spacingCss = (m) =>
  m ? `${m.top}px ${m.right}px ${m.bottom}px ${m.left}px` : undefined
export const cornersCss = (r) =>
  `${r.topLeft}px ${r.topRight}px ${r.bottomRight}px ${r.bottomLeft}px`

export const textCss = (t) => ({
  color: t.color,
  fontFamily: t.fontFamily,
  fontSize: t.fontSize,
  fontWeight: effectiveFontWeight(t),
  fontStyle: t.italic ? 'italic' : 'normal',
  textDecoration: t.underline ? 'underline' : 'none',
  textAlign: t.align,
  margin: spacingCss(t.margin),
})

export const buttonCss = (b) => ({
  ...textCss({ ...b, align: 'left', margin: undefined }),
  width: b.fullWidth ? '100%' : b.width,
  maxWidth: '100%',
  height: b.height,
  background: b.backgroundColor,
  border: `${b.borderWidth}px solid ${b.borderColor}`,
  borderRadius: cornersCss(b.radius),
  cursor: 'pointer',
})
