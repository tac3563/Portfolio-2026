import { caseStudy } from "@/content/projects";
import { CaseStudyChapter } from "@/components/case-study/chapter";
import type { DevelopmentPlan } from "@/types/content";

type CaseStudyPlanProps = {
  plan: DevelopmentPlan;
};

export function CaseStudyPlan({ plan }: CaseStudyPlanProps) {
  return (
    <div className="case-study-plan bg-ink-900 text-paper-100 focus-ring-inverse">
      <div className="flex container-page flex-col gap-12 pt-24 pb-24 md:gap-28 md:pt-32 md:pb-40">
        <CaseStudyChapter id="case-study-building" heading={caseStudy.building}>
          <div className="wysiwyg--lg wysiwyg" dangerouslySetInnerHTML={{ __html: plan.brief }} />
        </CaseStudyChapter>

        <CaseStudyChapter id="case-study-features" heading={caseStudy.features}>
          <ol className="flex flex-col">
            {plan.features.map((feature, index) => (
              <li
                key={feature.title}
                className="grid gap-2 border-b border-ink-800 py-5 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-7 md:gap-6"
              >
                <span aria-hidden="true" className="copy-meta text-ember-500 md:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2 md:col-span-6">
                  <h3 className="heading-2xs text-balance">{feature.title}</h3>
                  <p className="copy-md text-pretty text-taupe-300">{feature.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </CaseStudyChapter>

        <CaseStudyChapter id="case-study-stack" heading={caseStudy.stack}>
          <dl className="flex flex-col">
            {plan.stack.map((item) => (
              <div
                key={item.name}
                className="grid gap-2 border-b border-ink-800 py-5 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-7 md:gap-6"
              >
                <dt className="heading-2xs md:col-span-2">{item.name}</dt>
                <dd className="copy-md text-pretty text-taupe-300 md:col-span-5">{item.reason}</dd>
              </div>
            ))}
          </dl>
        </CaseStudyChapter>

        <CaseStudyChapter id="case-study-architecture" heading={caseStudy.architecture}>
          <div
            className="wysiwyg--lg wysiwyg"
            dangerouslySetInnerHTML={{ __html: plan.architecture }}
          />
        </CaseStudyChapter>

        {plan.challenges.length > 0 && (
          <CaseStudyChapter id="case-study-problems" heading={caseStudy.problems}>
            {plan.challenges.map((challenge) => (
              <div key={challenge.title} className="flex flex-col gap-3">
                <h3 className="heading-xs text-balance">{challenge.title}</h3>
                <p className="copy-md text-pretty text-taupe-300">{challenge.body}</p>
              </div>
            ))}
          </CaseStudyChapter>
        )}
      </div>
    </div>
  );
}
