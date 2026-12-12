import { BackLink, Eyebrow } from "@/components/school/page-header";
import { ShoppingList } from "./shopping-list";

export default function SpesaPage() {
  return (
    <div className="flex flex-col gap-5">
      <BackLink href="/dieta" label="La tua dieta" />
      <header>
        <Eyebrow>Lista della spesa</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          La spesa <em className="font-medium text-brand">della settimana</em>
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Le quantità sono già calcolate sulle tue porzioni per tutti i 7 giorni del piano. Spunta quello che metti nel carrello.
        </p>
      </header>
      <ShoppingList />
    </div>
  );
}
