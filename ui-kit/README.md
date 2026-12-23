# 3D UI kit

A small reusable library for ordinary HTML: an action button (`.z3d-button`), a wrapping control group (`.z3d-toolbar`), and a panel surface (`.z3d-panel`). Load the [design tokens](../design-system/tokens.css) first and [components.css](components.css) second. There is no framework or build step.

Use a native `<button type="button">` for actions. To make a toggle, give it a stable label and update `aria-pressed` when the state changes. The CSS supplies focus styling, not click behavior. Use the toolbar class on a `div` for layout; it does not assign the ARIA toolbar role or change the expected keyboard interaction. Choose the panel element for its content: use a `div` for a decoration, or a labeled `section` when it contains a meaningful group.

See the [showcase](../examples/spatial-card/index.html) for an example that uses all three components.

## العربية

مكتبة صغيرة فيها زر، مجموعة أدوات بتلفّ عالشاشات الضيّقة، وسطح لوحة. حمّل ملف التوكنز أولاً، بعده ملف المكوّنات. ما في فريمورك ولا خطوة بناء. خلّي الزر HTML عادي وباسم واضح، وخلي JavaScript يبدّل الحالة لما يكون الزر للتبديل.
