# Visualtests production demo

The [Production story capture workflow](.github/workflows/visual.yml) builds the same two badge
stories in Ladle and Storybook, then uploads one desktop screenshot per story using GitHub OIDC.

After the first build on `main` establishes a baseline, change `readyColor` in
[the shared badge](fixtures/StatusBadge.jsx) on a branch in this repository and open a pull request.
Each suite should show one changed badge and one unchanged badge.
