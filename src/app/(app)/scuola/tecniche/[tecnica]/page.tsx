import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronIcon } from "@/components/icons";
import { BackLink, Eyebrow } from "@/components/school/page-header";
import { RecipeCard } from "@/components/school/recipe-card";
import { getTechnique, lessonsByTechnique, recipesByTechnique, TECHNIQUES } from "@/lib/school/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return TECHNIQUES.map((t) => ({ tecnica: t.id }));
}

export default async function TecnicaPage({ params }: PageProps<"/scuola/tecniche/[tecnica]">) {
  const { tecnica } = await params;
  const technique = getTechnique(tecnica);
  if (!technique) notFound();
  const lessons = lessonsByTechnique(technique.id).filter(({ course }) => !course.collection);
  const all = recipesByTechnique(technique.id);
  const isCore = (r: (typeof all)[number]) => (!r.course.collection || !!r.course.guide) && !r.recipe.optional;
  const recipes = all.filter(isCore);
  const extra = all.filter((r) => !isCore(r));

  return (
    <div className="flex flex-col gap-5">
      <BackLink href="/scuola" label="Scuola" />
      <header>
        <Eyebrow>Tecnica</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">{technique.name}</h1>
        <p className="text-[15px] text-muted">{technique.short}</p>
      </header>

      {lessons.map(({ course, lesson }) => (
        <Link
          key={`${course.slug}/${lesson.slug}`}
          href={`/scuola/${course.slug}/${lesson.slug}`}
          className="flex items-center gap-3 rounded-2xl border-[1.5px] border-dashed border-basil bg-card px-4 py-3"
        >
          <span className="flex-1">
            <span className="block text-xs text-muted">Lezione · {course.title}</span>
            <span className="block text-[15px] font-extrabold">{lesson.title}</span>
          </span>
          <ChevronIcon size={18} className="text-muted" />
        </Link>
      ))}

      <ul className="flex flex-col gap-2.5">
        {recipes.map(({ recipe, course }) => (
          <RecipeCard key={recipe.slug} recipe={recipe} subtitle={`Corso ${course.level}`} />
        ))}
      </ul>

      {extra.length > 0 && (
        <details className="rounded-md border border-dashed border-line px-4 py-3">
          <summary className="cursor-pointer font-display text-lg font-bold">
            Ricette facoltative <span className="font-sans text-sm font-bold text-muted">({extra.length})</span>
          </summary>
          <ul className="mt-3 flex flex-col gap-2.5">
            {extra.map(({ recipe }) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
