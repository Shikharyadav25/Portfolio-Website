// A profile handle stays visible if its public stats are unavailable.
const profiles = [
  ['lc', 'https://leetcode-api-faisal.vercel.app/shikharyadav07', data => data.totalSolved, 'solved'],
  ['cf', 'https://codeforces.com/api/user.info?handles=shikharyadav595', data => data.result?.[0]?.rating, 'rating'],
  ['cc', 'https://codechef-api.onrender.com/api/shikhar_77', data => data.rating, 'rating']
];

const statsObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  statsObserver.disconnect();
  profiles.forEach(async ([id, url, getValue, label]) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (!response.ok) return;
      const number = Number.parseInt(getValue(await response.json()), 10);
      if (Number.isFinite(number)) document.getElementById(id).textContent = number + ' ' + label;
    } catch {
      // No retry on this visit. The link to the source is always available.
    }
  });
}, { rootMargin: '450px' });
statsObserver.observe(document.getElementById('coding'));
