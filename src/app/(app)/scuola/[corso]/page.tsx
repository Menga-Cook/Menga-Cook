import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronIcon } from "@/components/icons";
import { BackLink, Eyebrow } from "@/components/school/page-header";
import { CourseProgress } from "@/components/school/course-progress";
import { COURSES, coreRecipes, getCourse } from "@/lib/school/catalog";
import type { Lesson } from "@/lib/school/types";

/** Consecutive lessons with the same section, in course order. */
function sections(lessons: Lesson[]): { title?: string; lessons: Lesson[] }[] {
  const out: { title?: string; lessons: Lesson[] }[] = [];
  for (const l of lessons) {
    const last = out.at(-1);
    if (last && last.title === l.section) last.lessons.push(l);
    else out.push({ title: l.section, lessons: [l] });
  }
  return out;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ corso: c.slug }));
}

export default async function CorsoPage({ params }: PageProps<"/scuola/[corso]">) {
  const { corso } = await params;
  const course = getCourse(corso);
  if (!course) notFound();

  return (
    <div className="flex flex-col gap-5">
      <BackLink href="/scuola" label="Scuola" />
      <header>
        <Eyebrow>{course.guide ? "Carne e pesce" : course.collection ? "Ricette facoltative" : `Corso · livello ${course.level}`}</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">{course.title}</h1>
        <p className="font-display text-[17px] text-muted italic">{course.subtitle}</p>
      </header>
      <div className="flex flex-col gap-3 text-[15px] leading-relaxed">
        {course.description.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <CourseProgress slugs={course.lessons.flatMap((l) => (course.collection ? l.recipes : coreRecipes(l)).map((r) => r.slug))} />

      {sections(course.lessons).map(({ title, lessons }) => (
        <section key={title ?? "lezioni"} className="flex flex-col gap-2.5">
          {title && <h2 className="font-display text-xl font-bold">{title}</h2>}
          <ol className="flex flex-col gap-2.5">
            {lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={`/scuola/${course.slug}/${lesson.slug}`}
                  className="flex items-center gap-3 rounded-md border border-line bg-card px-4 py-3 shadow-[0_2px_0_var(--color-line)]"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-lg font-bold text-brand">
                    {course.lessons.indexOf(lesson) + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] leading-tight font-extrabold">{lesson.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-muted">{lesson.summary}</span>
                    <span className="mt-1 block text-xs font-bold text-basil">
                      {(course.collection ? lesson.recipes : coreRecipes(lesson)).map((r) => r.title).join(" · ")}
                    </span>
                  </span>
                  <ChevronIcon size={18} className="shrink-0 text-muted" />
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section className="text-xs leading-relaxed text-muted">
        <h2 className="font-extrabold">Fonti e ispirazione</h2>
        <p>
          Ricette e spiegazioni scritte per Menga Cook, confrontando fonti della tradizione italiana e di scienza
          della cucina:{" "}
          {course.sources.map((s, i) => (
            <span key={s.label}>
              {i > 0 && ", "}
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label}
                </a>
              ) : (
                s.label
              )}
            </span>
          ))}
          .
        </p>
      </section>
    </div>
  );
}
