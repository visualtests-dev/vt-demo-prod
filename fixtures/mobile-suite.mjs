export const screens = [
  {
    id: "overview",
    title: "Overview",
    subtitle: "Your team's visual reviews",
    summary: "3 reviews need attention",
    rows: [["Storefront", "2 ready"], ["Documentation", "1 ready"], ["Design system", "Up to date"]],
    details: "Review the storefront before publishing the next release.",
  },
  {
    id: "repositories",
    title: "Repositories",
    subtitle: "Connected projects",
    summary: "3 connected repositories",
    rows: [["storefront", "Main"], ["documentation", "Main"], ["design-system", "Release"]],
    details: "New pushes to the default branch update this list.",
  },
  {
    id: "builds",
    title: "Builds",
    subtitle: "Recent screenshot uploads",
    summary: "Build #184 is ready",
    rows: [["#184 · Storefront", "Ready"], ["#183 · Help center", "Passed"], ["#182 · Components", "Passed"]],
    details: "Build #184 uploaded 48 screenshots from Chrome and Safari.",
  },
  {
    id: "review",
    title: "Review",
    subtitle: "Storefront · Pull request #35",
    summary: "2 screenshots changed",
    rows: [["Checkout", "Changed"], ["Cart", "Added"], ["Home", "Unchanged"]],
    details: "A discount banner and a new cart state are ready to review.",
  },
  {
    id: "baselines",
    title: "Baselines",
    subtitle: "Reference builds",
    summary: "Main uses build #183",
    rows: [["Main", "48 screens"], ["Release", "24 screens"], ["Preview", "12 screens"]],
    details: "The current baseline was recorded from the default branch.",
  },
  {
    id: "usage",
    title: "Usage",
    subtitle: "Screenshot activity this month",
    summary: "1,280 screenshots captured",
    rows: [["Storefront", "810"], ["Documentation", "320"], ["Design system", "150"]],
    details: "Mobile Safari accounts for 280 of this month's screenshots.",
  },
  {
    id: "members",
    title: "Members",
    subtitle: "People with access",
    summary: "4 active members",
    rows: [["Alex Rivera", "Owner"], ["Devin Kim", "Reviewer"], ["Jordan Ellis", "Member"]],
    details: "One more member has access through the GitHub App.",
  },
  {
    id: "settings",
    title: "Settings",
    subtitle: "Storefront configuration",
    summary: "Visual reviews are enabled",
    rows: [["Base branch", "Main"], ["GitHub checks", "Enabled"], ["Review visibility", "Team"]],
    details: "Updates apply to new builds for this repository.",
  },
];

export function renderScreen(screen) {
  const rows = screen.rows
    .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
    .join("");
  return `<!doctype html>
<html lang="en" data-theme="light">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${screen.title} · Northstar</title>
<style>
  :root { color-scheme: light; --page: #edf3f6; --card: #fff; --text: #142335; --muted: #43566a;
    --line: #cedae3; --accent: #0b5a73; --badge: #d9eff4; font: 16px system-ui, sans-serif; }
  :root[data-theme="dark"] { color-scheme: dark; --page: #121d2a; --card: #1e3043;
    --text: #f2f7fa; --muted: #c1cfdd; --line: #42576d; --accent: #a6e2f5; --badge: #214e61; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--page); color: var(--text); }
  header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px;
    border-bottom: 1px solid var(--line); background: var(--card); }
  button { padding: 7px 12px; color: var(--accent); background: var(--card);
    border: 1px solid var(--line); border-radius: 6px; font: inherit; }
  main { max-width: 36rem; margin: auto; padding: 24px 20px; }
  h1 { margin: 0 0 4px; font-size: 2rem; }
  p { margin: 0; color: var(--muted); }
  ul { list-style: none; padding: 0; margin: 16px 0; }
  li { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding: 9px 0; }
  li + li { border-top: 1px solid var(--line); }
  li strong { color: var(--muted); text-align: right; white-space: nowrap; font-size: 0.875rem; }
  article { margin-top: 20px; background: var(--card); border: 1px solid var(--line);
    border-radius: 14px; padding: 16px; }
  .summary { display: inline-block; color: var(--accent); background: var(--badge);
    padding: 6px 10px; border-radius: 8px; font-weight: 650; }
  summary { color: var(--accent); font-weight: 650; padding: 5px 0; }
  details p { margin-top: 8px; line-height: 1.45; }
</style>
<body>
  <header><strong>Northstar</strong><button type="button" id="theme">Dark mode</button></header>
  <main>
    <h1>${screen.title}</h1>
    <p>${screen.subtitle}</p>
    <article>
      <p class="summary">${screen.summary}</p>
      <ul>${rows}</ul>
      <details><summary>Details</summary><p id="details-content">${screen.details}</p></details>
    </article>
  </main>
  <script>
    document.querySelector('#theme').addEventListener('click', ({ currentTarget }) => {
      const dark = document.documentElement.dataset.theme === 'dark';
      document.documentElement.dataset.theme = dark ? 'light' : 'dark';
      currentTarget.textContent = dark ? 'Dark mode' : 'Light mode';
    });
  </script>
</body>
</html>`;
}
