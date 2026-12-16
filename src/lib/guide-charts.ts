import { guides } from "./guides";
import { profileLayout } from "./profile-layout";

// A compound can appear in several trials. Only link the study named in the guide.
export const guideCharts = guides.flatMap(guide => {
  if (!guide.trials?.length) return [];
  const records = new Set(guide.comparisons.flatMap(({ first, second }) => [first, second]));
  return [...records].flatMap(record => {
    const { chart } = profileLayout(record);
    return chart && guide.trials?.includes(chart.trial) ? [{ guide, record, chart }] : [];
  });
});
