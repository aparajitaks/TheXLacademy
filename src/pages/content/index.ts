// Barrel of every recreated internal page's captured content.
// Each module mirrors one page of thexlacademy.com (body HTML + scoped CSS class).

import * as advancedExcel from './advanced-excel';
import * as blog from './blog';
import * as branchBangalore from './branch-bangalore';
import * as branchDelhi from './branch-delhi';
import * as branchGurugram from './branch-gurugram';
import * as branchMumbai from './branch-mumbai';
import * as branchNoida from './branch-noida';
import * as branchPune from './branch-pune';
import * as cancellationRefund from './cancellation-refund';
import * as dataAnalyticsPython from './data-analytics-python';
import * as dataAnalytics from './data-analytics';
import * as dataScience from './data-science';
import * as educationLoan from './education-loan';
import * as enroll from './enroll';
import * as machineLearning from './machine-learning';
import * as misReporting from './mis-reporting';
import * as payNow from './pay-now';
import * as placement from './placement';
import * as powerBi from './power-bi';
import * as privacyPolicy from './privacy-policy';
import * as python from './python';
import * as sqlServer from './sql-server';
import * as tableau from './tableau';
import * as termsConditions from './terms-conditions';
import * as thankYou from './thank-you';

export type PageModule = {
  /** Page-unique wrapper class the scoped CSS is bound to. */
  pageClass: string;
  title: string;
  description: string;
  /** Value of the reference `PAGE_CONFIG.preselect`, kept verbatim. */
  preselect: string;
  /** Raw page body HTML (scripts stripped, links rewritten to router paths). */
  html: string;
};

export const PAGE_MODULES: Record<string, PageModule> = {
  'advanced-excel': advancedExcel,
  blog,
  'branch-bangalore': branchBangalore,
  'branch-delhi': branchDelhi,
  'branch-gurugram': branchGurugram,
  'branch-mumbai': branchMumbai,
  'branch-noida': branchNoida,
  'branch-pune': branchPune,
  'cancellation-refund': cancellationRefund,
  'data-analytics-python': dataAnalyticsPython,
  'data-analytics': dataAnalytics,
  'data-science': dataScience,
  'education-loan': educationLoan,
  enroll,
  'machine-learning': machineLearning,
  'mis-reporting': misReporting,
  'pay-now': payNow,
  placement,
  'power-bi': powerBi,
  'privacy-policy': privacyPolicy,
  python,
  'sql-server': sqlServer,
  tableau,
  'terms-conditions': termsConditions,
  'thank-you': thankYou,
};
