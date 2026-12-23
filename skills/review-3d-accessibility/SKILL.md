---
name: review-3d-accessibility
description: Test web 3D interfaces for keyboard operation, focus, reduced motion, graphics failure and rendering cost. Use before publishing a 3D interface or when diagnosing lag or an unusable scene.
---

# Review 3D accessibility

1. Define three actions a visitor must be able to finish. Run them with keyboard only. Check Tab and Shift+Tab order, visible focus, activation and returning from any modal or immersive view. Include at least one failure-and-recovery path. Test meaningful screen reader announcements on a supported browser/reader pairing before claiming they work.
2. Enable the operating system's reduced-motion preference (or emulate it for a smoke check). Confirm non-essential camera moves and transforms stop, not just run faster. If the user can also switch off the 3D view, confirm the state is clear and controls still work. Distinguish this focused check from a full WCAG audit.
3. Simulate unavailable graphics or asset failure. The flat view should still expose essential information and actions, with input already entered preserved where relevant. Check viewport overflow at 320 CSS pixels and inspect clear focus and legibility at narrow and wide widths.
4. Record cold load, ten seconds idle, and a repeatable interaction on the same viewport and device/profile. Record page size and an interaction frame-time trace. Compare before/after using the same scenario. Choose a target tied to the intended device, not a universal frame-rate promise. Fix the measured bottleneck: avoid rendering idle scenes, limit expensive shadows or high DPR, reuse materials and geometry, and reduce heavy textures or effects before removing the fallback.
5. Name the environment, which paths passed or failed, and what was not tested. Never claim real-device, screen-reader, or tolerable-motion coverage from one automated desktop run.

References: [W3C guidance on interaction-triggered animation](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html), [the local demo checklist](../../examples/spatial-card/checklist.md), and [R3F scaling](https://r3f.docs.pmnd.rs/advanced/scaling-performance).
