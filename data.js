export const STATUSES = ['open', 'testing', 'improved'];

const clean = value => typeof value === 'string' ? value.trim() : '';

export function createReport(input, now = Date.now()) {
  const problem = clean(input?.problem);
  const outcome = clean(input?.outcome);
  if (!problem || !outcome) throw new Error('Add both a problem and a desired outcome.');
  return {
    id: String(now),
    createdAt: new Date(now).toISOString(),
    problem,
    people: clean(input.people),
    outcome,
    assumption: clean(input.assumption),
    nextAction: clean(input.nextAction),
    status: 'open'
  };
}

export function parseReports(raw) {
  try {
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(item => item && typeof item.id === 'string' &&
      typeof item.problem === 'string' && typeof item.outcome === 'string' &&
      STATUSES.includes(item.status));
  } catch {
    return [];
  }
}

export function setStatus(reports, id, status) {
  if (!STATUSES.includes(status)) throw new Error('Unknown status.');
  return reports.map(report => report.id === id ? { ...report, status } : report);
}

