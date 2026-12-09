import NextLink from "next/link";
import { cv } from "@/content/cv";
import { site } from "@/config/site";

type CvSectionHeadingProps = {
  id: string;
  index: number;
  text: string;
};

function CvSectionHeading({ id, index, text }: CvSectionHeadingProps) {
  return (
    <h2
      id={id}
      className="flex items-center gap-3 border-b border-ink-900 pb-3 heading-xs uppercase"
    >
      <span aria-hidden="true" className="copy-meta text-ember-600">
        {String(index).padStart(2, "0")}
      </span>
      {text}
    </h2>
  );
}

export function CvSheet() {
  const websiteHost = new URL(site.url).host;
  const contactDetails = [
    { label: site.locality, href: undefined, isPrintOnly: false },
    { label: cv.email, href: `mailto:${cv.email}`, isPrintOnly: false },
    // Readers on the page are already on the site; the PDF travels without it
    { label: websiteHost, href: site.url, isPrintOnly: true },
    ...site.socials.map((social) => ({ ...social, isPrintOnly: false })),
  ];

  return (
    <article
      aria-labelledby="cv-heading"
      className="cv-sheet flex flex-col gap-12 rounded-3xl border border-paper-300 bg-paper-50 p-6 shadow-xl sm:p-10 lg:p-14 print:gap-8 print:rounded-none print:border-0 print:bg-transparent print:p-0 print:shadow-none"
    >
      <header className="grid gap-x-12 gap-y-8 md:grid-cols-12 md:items-end print:grid-cols-12 print:items-end print:gap-x-8">
        <div className="flex flex-col gap-4 md:col-span-8 print:col-span-8">
          <p className="copy-label text-ember-600">{cv.label}</p>
          <h1 id="cv-heading" className="optical-trim heading-2xl uppercase">
            {site.name}
          </h1>
          <p className="heading-sm text-taupe-500">{cv.role}</p>
        </div>
        <div className="flex flex-col gap-3 md:col-span-4 print:col-span-4">
          <h2 className="copy-label text-taupe-500">{cv.contactLabel}</h2>
          <ul className="flex flex-col gap-1.5 copy-md">
            {contactDetails.map((detail) => (
              <li
                key={detail.label}
                className={detail.isPrintOnly ? "hidden print:list-item" : undefined}
              >
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="underline decoration-paper-400 underline-offset-4 hover:text-ember-600 hover:decoration-ember-600 focus-visible:text-ember-600"
                  >
                    {detail.label}
                  </a>
                ) : (
                  detail.label
                )}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="grid gap-x-12 lg:grid-cols-12 print:grid-cols-12 print:gap-x-8">
        <p className="border-l-2 border-ember-600 pl-5 copy-lg text-pretty lg:col-span-8 print:col-span-8">
          {cv.summary}
        </p>
      </div>

      <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12 print:grid-cols-12 print:gap-x-8 print:gap-y-8">
        <div className="flex flex-col gap-12 lg:col-span-8 print:col-span-8 print:gap-8">
          <section aria-labelledby="cv-experience" className="flex flex-col gap-8 print:gap-6">
            <CvSectionHeading id="cv-experience" index={1} text={cv.experienceHeading} />
            <ol className="flex flex-col">
              {cv.experience.map((role) => (
                <li
                  key={`${role.company}-${role.start}`}
                  className="flex flex-col gap-4 border-l border-paper-300 pb-12 pl-7 last:pb-0 print:gap-3 print:pb-6"
                >
                  <p className="relative copy-meta text-ember-600">
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 -left-7 size-2.5 -translate-1/2 rounded-full bg-ember-600"
                    />
                    {role.start} – {role.end}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="heading-xs">{role.title}</h3>
                    <p className="copy-md text-taupe-500">
                      {role.location ? `${role.company}, ${role.location}` : role.company}
                    </p>
                  </div>
                  <p className="copy-md text-pretty">{role.summary}</p>
                  {role.achievements.length > 0 && (
                    <ul className="flex flex-col gap-3 print:gap-2">
                      {role.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="flex break-inside-avoid gap-3 copy-md text-pretty"
                        >
                          <span aria-hidden="true" className="text-ember-600">
                            →
                          </span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="cv-education"
            className="flex break-inside-avoid flex-col gap-4"
          >
            <CvSectionHeading id="cv-education" index={2} text={cv.educationHeading} />
            <ul className="flex flex-col gap-2 copy-md text-pretty">
              {cv.education.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="flex flex-col gap-12 lg:col-span-4 print:col-span-4 print:gap-6">
          <section aria-labelledby="cv-projects" className="flex break-inside-avoid flex-col gap-6">
            <CvSectionHeading id="cv-projects" index={3} text={cv.projectsHeading} />
            <ul className="flex flex-col">
              {cv.projects.map((project) => (
                <li
                  key={project.href}
                  className="flex flex-col gap-2 border-t border-paper-300 py-5 first:border-t-0 first:pt-0 last:pb-0 print:py-3"
                >
                  <h3 className="heading-xs">
                    {/* Absolute so the links in the printed PDF point at the live site, not wherever it was printed from */}
                    <NextLink
                      href={`${site.url}${project.href}`}
                      className="hover:text-ember-600 focus-visible:text-ember-600"
                    >
                      {project.title}
                    </NextLink>
                  </h3>
                  <p className="copy-md text-pretty text-taupe-600">{project.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cv-skills" className="flex break-inside-avoid flex-col gap-6">
            <CvSectionHeading id="cv-skills" index={4} text={cv.skillsHeading} />
            <dl className="flex flex-col gap-6 print:gap-4">
              {cv.skills.map((group) => (
                <div key={group.label} className="flex flex-col gap-2.5">
                  <dt className="copy-label text-taupe-500">{group.label}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-full border border-paper-400 px-3 py-1.5 copy-meta print:px-2.5 print:py-1"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </aside>
      </div>
    </article>
  );
}
