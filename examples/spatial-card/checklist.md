# Spatial card browser checklist

1. Open `index.html` from disk while offline. The heading, description and card should render without extra requests.
2. Tab to **3D view**. The focus outline should be clear. Press Space, then Enter. The button should keep focus and each action should update both the view and the visible mode. The control name remains stable.
3. Turn on reduced motion and reopen. It should start flat. You can still turn on 3D, but the change should be immediate. Turning on reduced motion while 3D is active should switch back to flat.
4. Disable JavaScript and reopen. The flat card and explanatory text should remain, without a nonworking button. At 320 CSS pixels, content should fit without sideways scrolling.
5. This is a smoke checklist. For assistive technology coverage, add a screen reader/browser pairing and check the button's pressed state and status announcement manually.
