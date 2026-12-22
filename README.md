# Visualtests production demo

The [Production story capture workflow](.github/workflows/visual.yml) builds the same two badge
stories in Ladle and Storybook, then uploads one desktop screenshot per story using GitHub OIDC.

After the first build on `main` establishes a baseline, change `readyColor` in
[the shared badge](fixtures/StatusBadge.jsx) on a branch in this repository and open a pull request.
Each suite should show one changed badge and one unchanged badge.

## Browser and operating system canary

Choose a **Screenshots** workflow in Actions to run a single browser and OS pair.
The canary covers Chrome, Edge, and Firefox on Linux, macOS, and Windows, plus native Safari
on macOS. Each workflow captures the same pricing page, uploads through GitHub OIDC into
a separate Visualtests suite, and links to the capture files and review.

The workflows and capture scripts originate in the [Visualtests examples](https://github.com/visualtests-dev/examples).
