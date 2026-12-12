import { Eyebrow } from "@/components/school/page-header";
import { DietApp } from "./diet-app";

export default function DietaPage() {
  return (
    <div className="flex flex-col gap-5">
      <header>
        <Eyebrow>La tua dieta</Eyebrow>
        <h1 className="font-display text-[32px] leading-tight font-bold">
          Mangia bene, <em className="font-medium text-brand">arriva al tuo peso</em>
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          Inserisci i tuoi dati: calcolo le calorie giuste e ti preparo una settimana di piatti presi dalle ricette di Menga
          Cook, ognuno con le sue alternative.
        </p>
      </header>
      <DietApp />
      <p className="text-center text-xs leading-relaxed text-muted">
        I calcoli sono una stima (formula di Mifflin-St Jeor) e non sostituiscono il parere di un medico o di un nutrizionista,
        soprattutto in gravidanza, allattamento o con patologie. La dieta è salvata solo su questo dispositivo.
      </p>
    </div>
  );
}
