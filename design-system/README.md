# 3D UI design system starter

The design system is the shared rules; the UI kit is the code that implements some of them. This starter defines a single dark palette and rules for space, focus and motion. It is not a complete design system yet.

| Rule | How to apply it |
| --- | --- |
| Color | Use `--z3d-text` on `--z3d-canvas`; use `--z3d-accent-ink` on `--z3d-accent`. Recheck contrast when overriding tokens. Don't use color alone to communicate state. |
| Layout | Space toolbar items with `--z3d-gap`. Let them wrap instead of squeezing text. Use the control radius for buttons and the panel radius for surfaces. |
| Focus | Keep a visible focus ring using `--z3d-focus`. Preserve reading order and keep task controls outside angled/decorative content. |
| Target size | The example uses a 44 px minimum button height as a project rule. Check target size and spacing on your own screens. |
| Depth and motion | Use depth for previews or orientation. Keep the flat view usable. Respect reduced motion and use `--z3d-motion` for optional transitions. |

Files: [shared tokens](tokens.css), [UI kit](../ui-kit/README.md), [design showcase](../examples/spatial-card/index.html).

## العربية

هيدا أساس نظام تصميم: ألوان مشتركة، مسافات، قواعد للتركيز والحركة. مكتبة المكوّنات بتطبّق هالقواعد، والمعرض بيورجي كيف بتتركّب المكوّنات بواجهة واحدة. إذا بدّلت الألوان، افحص التباين من جديد. خلي التركيز واضح، والواجهة قابلة للاستخدام بدون 3D.
