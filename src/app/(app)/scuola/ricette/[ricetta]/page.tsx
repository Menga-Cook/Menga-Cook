import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClockIcon } from "@/components/icons";
import { BackLink, BulletList, Card, Eyebrow } from "@/components/school/page-header";
import { CookedButton, Ingredients, Steps } from "@/components/school/recipe-interactive";
import { ShareRecipeButton } from "@/components/school/share-recipe";
import { VideoEmbed, VideoSearchLink } from "@/components/school/video-embed";
import { ALLERGENS, recipeAllergens } from "@/lib/allergens";
import { allRecipes, formatMinutes, getRecipe, getTechnique } from "@/lib/school/catalog";
import { recipeShareText } from "@/lib/school/share";

export const dynamicParams = false;

export function generateStaticParams() {
  return allRecipes().map((r) => ({ ricetta: r.recipe.slug }));
}

export async function generateMetadata({ params }: PageProps<"/scuola/ricette/[ricetta]">): Promise<Metadata> {
  const { ricetta } = await params;
  const found = getRecipe(ricetta);
  if (!found) return {};
  const { recipe, lesson } = found;
  const video = recipe.video ?? lesson.video;
  const title = `${recipe.title} · Menga Cook`;
  // Preview card for WhatsApp/Telegram: the video thumbnail when there is one.
  return {
    title,
    description: recipe.intro,
    openGraph: {
      title,
      description: recipe.intro,
      type: "article",
      locale: "it_IT",
      ...(video ? { images: [{ url: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`, width: 480, height: 360 }] } : {}),
    },
  };
}

export default async function RicettaPage({ params }: PageProps<"/scuola/ricette/[ricetta]">) {
  const { ricetta } = await params;
  const found = getRecipe(ricetta);
  if (!found) notFound();
  const { recipe, lesson, course } = found;
  const technique = getTechnique(recipe.technique);
  const allergens = recipeAllergens(recipe);

  const facts = [
    { label: "Preparazione", value: formatMinutes(recipe.prepMinutes) },
    { label: "Cottura", value: recipe.cookMinutes ? formatMinutes(recipe.cookMinutes) : "nessuna" },
    { label: "Difficoltà", value: recipe.difficulty },
    ...(recipe.kcalPerServing ? [{ label: "Calorie", value: `~${recipe.kcalPerServing} kcal a porzione` }] : []),
  ];

  return (
    <article className="flex flex-col gap-5">
      <BackLink href={`/scuola/${course.slug}/${lesson.slug}`} label={lesson.title} />
      <header>
        <Eyebrow>Ricetta · {technique?.name}</Eyebrow>
        <h1 className="font-display text-[30px] leading-tight font-bold">{recipe.title}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">{recipe.intro}</p>
      </header>

      <ShareRecipeButton title={recipe.title} text={recipeShareText(recipe, lesson)} />

      <dl className="grid grid-cols-2 gap-2">
        {facts.map((f) => (
          <div key={f.label} className="rounded-md border border-line bg-card px-3 py-2">
            <dt className="flex items-center gap-1 text-[11px] font-extrabold tracking-[0.1em] text-muted uppercase">
              {f.label === "Cottura" || f.label === "Preparazione" ? <ClockIcon size={12} /> : null}
              {f.label}
            </dt>
            <dd className="text-sm font-bold first-letter:uppercase">{f.value}</dd>
          </div>
        ))}
      </dl>

      {allergens.length > 0 && (
        <p className="-mt-2 text-sm text-muted">
          <strong className="text-ink">Contiene:</strong>{" "}
          {allergens.map((id) => (id === "carne" ? "carne" : ALLERGENS.find((a) => a.id === id)?.label.toLowerCase())).join(", ")}
          . Controlla sempre le etichette.
        </p>
      )}

      <Card>
        <Ingredients items={recipe.ingredients} servings={recipe.servings} />
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-bold">Utensili</h2>
        <p className="-mt-2 text-sm text-muted">Preparali prima di iniziare.</p>
        <ul className="flex flex-wrap gap-2">
          {recipe.equipment.map((tool) => (
            <li key={tool} className="rounded-full border border-line bg-ground px-3 py-1 text-sm font-bold">
              {tool}
            </li>
          ))}
        </ul>
      </Card>

      <section className="flex flex-col gap-3" aria-labelledby="procedimento">
        <h2 id="procedimento" className="font-display text-xl font-bold">
          Procedimento
        </h2>
        <p className="-mt-1 text-xs text-muted">Tocca il numero di un passo per segnarlo come fatto.</p>
        <Steps steps={recipe.steps} />
      </section>

      <section className="flex flex-col gap-2" aria-labelledby="video">
        <h2 id="video" className="font-display text-xl font-bold">
          Video
        </h2>
        {recipe.video ? (
          <VideoEmbed video={recipe.video} />
        ) : (
          <p className="text-sm text-muted">Per questa ricetta non abbiamo ancora scelto un video: la descrizione è completa.</p>
        )}
        <VideoSearchLink query={`${recipe.title} ricetta`} />
      </section>

      <Card className="flex flex-col gap-3">
        <h2 className="font-display text-xl font-bold">Cosa impari</h2>
        <BulletList items={recipe.whatYouLearn} />
      </Card>

      <Card className="flex flex-col gap-3 border-brand-soft">
        <h2 className="font-display text-xl font-bold text-brand">Errori da evitare</h2>
        <BulletList items={recipe.mistakes} tone="brand" />
      </Card>

      {recipe.variants && (
        <Card className="flex flex-col gap-3">
          <h2 className="font-display text-xl font-bold">Varianti</h2>
          <BulletList items={recipe.variants} />
        </Card>
      )}

      {recipe.storage && (
        <Card className="flex flex-col gap-2">
          <h2 className="font-display text-xl font-bold">Conservazione</h2>
          <p className="text-[15px] leading-relaxed">{recipe.storage}</p>
        </Card>
      )}

      <CookedButton slug={recipe.slug} />

      {recipe.sources && (
        <p className="text-xs leading-relaxed text-muted">
          Fonti consultate:{" "}
          {recipe.sources.map((s, i) => (
            <span key={s.label}>
              {i > 0 && "; "}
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
      )}
    </article>
  );
}
