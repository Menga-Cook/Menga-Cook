import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/icons";
import { BackLink, BulletList, Card, Eyebrow } from "@/components/school/page-header";
import { RecipeCard } from "@/components/school/recipe-card";
import { VideoEmbed } from "@/components/school/video-embed";
import { COURSES, coreRecipes, getLesson, getTechnique, optionalRecipes } from "@/lib/school/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.flatMap((c) => c.lessons.map((l) => ({ corso: c.slug, lezione: l.slug })));
}

export default async function LezionePage({ params }: PageProps<"/scuola/[corso]/[lezione]">) {
  const { corso, lezione } = await params;
  const found = getLesson(corso, lezione);
  if (!found) notFound();
  const { course, lesson } = found;
  const index = course.lessons.indexOf(lesson);
  const next = course.lessons[index + 1];
  const technique = getTechnique(lesson.technique);
  const core = course.collection ? lesson.recipes : coreRecipes(lesson);
  const extra = course.collection ? [] : optionalRecipes(lesson);

  return (
    <div className="flex flex-col gap-5">
      <BackLink href={`/scuola/${course.slug}`} label={course.title} />
      <header>
        <Eyebrow>
          {course.guide
            ? `${course.title} · ${lesson.section ?? "Lezione"}`
            : `${course.collection ? "Raccolta" : `Lezione ${index + 1} di ${course.lessons.length}`} · ${technique?.name}`}
        </Eyebrow>
        <h1 className="font-display text-[30px] leading-tight font-bold">{lesson.title}</h1>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">{lesson.summary}</p>
      </header>

      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-bold">{course.guide ? "Cosa sapere" : "La tecnica"}</h2>
        {lesson.theory.map((p) => (
          <p key={p} className="text-[15px] leading-relaxed">
            {p}
          </p>
        ))}
      </Card>

      {lesson.guide && (
        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-bold">{lesson.guide.title}</h2>
          <dl className="flex flex-col divide-y divide-line">
            {lesson.guide.items.map((item) => (
              <div key={item.name} className="py-2.5 first:pt-0 last:pb-0">
                <dt className="text-[16px] font-extrabold">{item.name}</dt>
                <dd className="text-[15px] leading-relaxed">{item.what}</dd>
                <dd className="mt-0.5 text-sm leading-relaxed text-basil">
                  <strong>{lesson.guide?.cookLabel ?? "Come cuocerlo"}:</strong> {item.cook}
                </dd>
              </div>
            ))}
          </dl>
        </Card>
      )}

      {lesson.video && <VideoEmbed video={lesson.video} />}

      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-bold">Punti chiave</h2>
        <BulletList items={lesson.keyPoints} />
      </Card>

      <Card className="flex flex-col gap-3 border-brand-soft">
        <h2 className="font-display text-xl font-bold text-brand">Errori da evitare</h2>
        <BulletList items={lesson.mistakes} tone="brand" />
      </Card>

      <section className="flex flex-col gap-3" aria-labelledby="pratica">
        <h2 id="pratica" className="font-display text-xl font-bold">
          In pratica
        </h2>
        <ul className="flex flex-col gap-2.5">
          {core.map((r) => (
            <RecipeCard key={r.slug} recipe={r} />
          ))}
        </ul>
      </section>

      {extra.length > 0 && (
        <details className="rounded-md border border-dashed border-line px-4 py-3">
          <summary className="cursor-pointer font-display text-lg font-bold">
            Ricette facoltative <span className="font-sans text-sm font-bold text-muted">({extra.length})</span>
          </summary>
          <p className="mt-1 text-sm text-muted">Per esercitarti ancora con la stessa tecnica. Non servono per completare il corso.</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {extra.map((r) => (
              <RecipeCard key={r.slug} recipe={r} />
            ))}
          </ul>
        </details>
      )}

      {next && (
        <Link
          href={`/scuola/${course.slug}/${next.slug}`}
          className="flex items-center gap-3 rounded-2xl bg-basil px-4 py-3 text-ground"
        >
          <span className="flex-1">
            <span className="block text-xs opacity-85">{next.section && next.section !== lesson.section ? next.section : "Prossima lezione"}</span>
            <span className="block font-display text-[17px]">{next.title}</span>
          </span>
          <ArrowIcon size={18} />
        </Link>
      )}
    </div>
  );
}
