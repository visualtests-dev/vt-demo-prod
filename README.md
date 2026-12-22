# Visualtests production demo

The [Production story capture workflow](.github/workflows/visual.yml) builds the same two badge
stories in Ladle and Storybook, then uploads one desktop screenshot per story using GitHub OIDC.

After the first build on `main` establishes a baseline, change `readyColor` in
[the shared badge](fixtures/StatusBadge.jsx) on a branch in this repository and open a pull request.
Each suite should show one changed badge and one unchanged badge.

## Browser and operating system canary

[Production browser capture](.github/workflows/visual-browsers.yml) captures the same pricing
page with Chrome, Edge, and Firefox on Linux, macOS, and Windows, plus native Safari on macOS.
Each pair uploads through GitHub OIDC into a separate Visualtests suite. The run summary links
to the PNG and the corresponding build. Manual runs default to previews.

The capture scripts and matrix originate in the [Visualtests examples](https://github.com/visualtests-dev/examples).
