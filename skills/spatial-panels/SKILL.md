---
name: spatial-panels
description: Design spatial or immersive interface panels with readable depth, predictable focus, and equivalent flat controls. Use for dashboards in scenes, 3D product stages, and immersive navigation.
---

# Spatial panels

## Build the flow first

Write one sentence for the primary action and one for recovery. Put the action in a fixed, readable HTML panel. Arrange orientation cues and decorative surfaces behind it; avoid putting required text on an angled or occluded surface. Preserve the same action names and state in flat and 3D presentations.

## Design the space

- Choose a home view that shows the main subject and tells the user what to do. Expose a named reset view control. Avoid actions that depend on knowing a hidden camera angle.
- Add depth to distinguish spatial relationships, not as the only signal for selection. Pair selection with a readable label or clear state. Keep labels and controls visible at a narrow width; stack rather than shrink or clip them.
- Use normal links, buttons, and inputs for frequent tasks. Use the scene for direct manipulation when it adds value. Offer increment or reset controls when dragging is not possible, and never depend on hover.
- Treat immersive mode as separate. Start in a flat view, make entry explicit, and give the user a clear exit. Verify the actual device/input combination before claiming support. Keep the non-immersive path complete.

## Check the result

Run the flow with keyboard only, then with touch or a touch simulation, then in the flat view. Focus order should match reading order. Ensure the user can recover from a bad orientation without reloading. See the [spatial card demo](../../examples/spatial-card/index.html) for a stable HTML toolbar controlling a visual preview.
