import { z } from "zod";
import { buildEngine } from "@/features/clinical-calculators/engines/helpers";
import { formatInteger } from "@/features/clinical-calculators/utils";

const yesNoSchema = z.string().refine((value) => value === "yes" || value === "no", {
  message: "Selecione uma opção.",
});

const schema = z.object({
  age: z.coerce.number().int().min(18, "Informe idade entre 18 e 120 anos.").max(120, "Informe idade entre 18 e 120 anos."),
  systolicBloodPressure: z.coerce.number().int().min(30, "Informe PAS entre 30 e 300 mmHg.").max(300, "Informe PAS entre 30 e 300 mmHg."),
  diastolicBloodPressure: z.coerce.number().int().min(20, "Informe PAD entre 20 e 200 mmHg.").max(200, "Informe PAD entre 20 e 200 mmHg."),
  unilateralWeakness: yesNoSchema,
  speechWithoutWeakness: yesNoSchema,
  symptomDuration: z.coerce.number().int().min(0, "Informe duração entre 0 e 1440 minutos.").max(1440, "Informe duração entre 0 e 1440 minutos."),
  diabetes: yesNoSchema,
});

export const abcd2Engine = buildEngine(schema, (values) => {
  const agePoints = values.age >= 60 ? 1 : 0;
  const pressurePoints = values.systolicBloodPressure >= 140 || values.diastolicBloodPressure >= 90 ? 1 : 0;
  const clinicalPoints = values.unilateralWeakness === "yes" ? 2 : values.speechWithoutWeakness === "yes" ? 1 : 0;
  const durationPoints = values.symptomDuration >= 60 ? 2 : values.symptomDuration >= 10 ? 1 : 0;
  const diabetesPoints = values.diabetes === "yes" ? 1 : 0;
  const total = agePoints + pressurePoints + clinicalPoints + durationPoints + diabetesPoints;

  let status = "Menor risco relativo";
  let tone: "success" | "warning" | "danger" = "success";
  let interpretation =
    "ABCD2 entre 0 e 3, compatível com menor risco relativo em comparação com faixas mais altas, sem excluir investigação urgente.";

  if (total >= 4 && total <= 5) {
    status = "Risco mais alto";
    tone = "warning";
    interpretation = "ABCD2 entre 4 e 5, compatível com risco mais alto de AVC precoce após AIT.";
  } else if (total >= 6) {
    status = "Risco alto";
    tone = "danger";
    interpretation = "ABCD2 entre 6 e 7, compatível com risco alto e necessidade de avaliação urgente.";
  }

  return {
    headline: {
      label: "Score ABCD2",
      value: formatInteger(total),
      status,
      tone,
      description: "O score varia de 0 a 7 e ajuda na estratificação inicial após AIT.",
    },
    interpretation: {
      title: "Interpretação clínica",
      tone,
      description: interpretation,
      bullets: [
        "O ABCD2 ajuda na estratificação, mas não deve substituir investigação etiológica urgente.",
        "Estenose carotídea importante, fibrilação atrial, lesão em imagem e outros achados de alto risco podem exigir conduta urgente mesmo com score mais baixo.",
      ],
    },
    calculation: {
      title: "Como foi calculado",
      rows: [
        { label: "Idade >= 60 anos", value: `${agePoints} ponto(s)` },
        { label: "PA >= 140/90 mmHg", value: `${pressurePoints} ponto(s)` },
        {
          label: "Clínica neurológica",
          value: `${clinicalPoints} ponto(s)`,
        },
        { label: "Duração dos sintomas", value: `${durationPoints} ponto(s)` },
        { label: "Diabetes", value: `${diabetesPoints} ponto(s)` },
      ],
      bullets: [
        values.unilateralWeakness === "yes"
          ? "Fraqueza unilateral recebeu prioridade e não foi somada com alteração de fala."
          : values.speechWithoutWeakness === "yes"
            ? "Alteração de fala sem fraqueza pontuou 1."
            : "Sem fraqueza unilateral ou alteração isolada de fala para pontuação clínica.",
      ],
    },
    extraPanels: [
      {
        title: "Leitura prática",
        tone,
        bullets: [
          "AIT suspeito exige investigação rápida de causa, prevenção secundária e orientação especializada.",
          "Score baixo não exclui etiologias potencialmente graves.",
        ],
      },
    ],
  };
});

export const calculatorEngine = abcd2Engine;
