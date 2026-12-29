import type { Domain } from '../content/domains'

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Runs at build time, so the home page ships as plain HTML with no framework. */
export function renderDomains(domains: Domain[]): string {
  return domains
    .map((domain, index) => {
      const style = `--i:${index};--paint:${domain.paint};--ink:${domain.ink};--accent:${domain.accent}`
      return `<li class="plate" style="${escapeHtml(style)}">
  <a href="${escapeHtml(domain.href)}">
    <span class="name">${escapeHtml(domain.name)}</span>
    <span class="address">${escapeHtml(domain.address)}</span>
    <span class="body">
      <span class="description">${escapeHtml(domain.description)}</span>
      <span class="go"><span class="action">${escapeHtml(domain.action)}</span>${domain.signIn ? '<span class="gate">Sign-in required</span>' : ''}</span>
    </span>
  </a>
</li>`
    })
    .join('\n')
}
