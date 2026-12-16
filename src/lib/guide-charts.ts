import { guides } from "./guides";
import { profileLayout } from "./profile-layout";

// A compound can appear in several trials. Only link the study named in the guide.
export const guideCharts = guides.flatMap(guide => {
  if (!guide.trials?.length) return [];
  const records = new Set(guide.comparisons.flatMap(({ first, second }) => [first, second]));
  const studies = [...records].flatMap(record =>
    profileLayout(record).studies.map(({ chart }) => ({ record, chart })));
  return guide.trials.flatMap(name => {
    const matches = studies.filter(({ chart }) => chart.trial === name);
    const match = matches.find(({ record, chart }) => chart.primary === record.slug) ?? matches[0];
    if (!match) return [];
    const { record, chart } = match;
    const href = profileLayout(record).chart === chart ? `/compounds/${record.slug}#clinical-chart` : chart.path;
    return [{ guide, record, chart, href }];
  });
});
