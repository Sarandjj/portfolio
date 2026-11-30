// Lighthouse CI: the same scores as PageSpeed Insights (mobile), for a few key pages of the built
// site. scripts/check-lighthouse.mjs serves dist/ on port 4401 and runs `lhci autorun` with this.
// Each page is measured 3 times and the median counts. Reports are written to .lighthouseci/.
const base = 'http://localhost:4401';
module.exports = {
  ci: {
    collect: {
      url: ['/', '/blog/flutter-web-seo', '/projects/finwise', '/services/web-development', '/contact'].map((p) => base + p),
      numberOfRuns: 3,
      settings: { chromeFlags: '--no-sandbox --headless=new' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.85, aggregationMethod: 'median-run' }],
        'categories:accessibility': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:best-practices': ['error', { minScore: 0.9, aggregationMethod: 'median-run' }],
        'categories:seo': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1, aggregationMethod: 'median-run' }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
