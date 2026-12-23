---
name: web-3d-components
description: Choose and build web 3D UI components using CSS 3D, Three.js, or React Three Fiber. Use for model viewers, interactive previews, and scene-backed interfaces with accessible HTML controls.
---

# Web 3D components

1. Name the task depth makes easier. If depth is decorative, start with CSS transforms and a flat version. Use Three.js or React Three Fiber for geometry, cameras or model inspection. Reuse the framework already in the project unless the product needs something it cannot do.
2. Sketch three layers: state, semantic HTML controls and scene. Put selection, active view and loading/error state in one place. Let mouse interactions on scene objects call the same actions as the keyboard-accessible HTML controls.
3. Start with one camera, one visible object and a named reset action. Put a text label and the essential data outside the canvas. Add geometry and materials only when they help the user distinguish objects, surfaces or depth.
4. In React Three Fiber, give `Canvas` an explicit layout size and a DOM fallback. Where the scene is still most of the time, use `frameloop="demand"`; schedule a frame when imperative controls change it. Do not route per-frame animation through React state. Provide a visible state for model loading or failure, plus a way to keep using the interface without the model.
5. Verify the keyboard path, a 320 CSS pixel viewport, canvas disabled or unavailable, and one representative low-power device or profile. Note which tests were simulated. Do not label a scene as accessible just because the canvas has a label.

## Deliver

State why the rendering approach fits, show the flat or fallback state, document controls, and note the viewport and device used for checks. See [Canvas](https://r3f.docs.pmnd.rs/api/canvas) and [R3F scaling](https://r3f.docs.pmnd.rs/advanced/scaling-performance) for current API behavior. The [CSS 3D example](../../examples/spatial-card/index.html) is a dependency-free starting point for visual depth.
