import type { CalculatorManifest } from "@/features/clinical-calculators/types";

const yesNoOptions = [
  { label: "Selecione...", value: "" },
  { label: "Sim", value: "yes" },
  { label: "Não", value: "no" },
];

export const abcd2Manifest: CalculatorManifest = {
  slug: "abcd2",
  title: "ABCD2",
  shortTitle: "ABCD2",
  description: "Estratificação precoce de risco após AIT.",
  seoTitle: "ABCD2 | Dosefy",
  seoDescription: "Calcule o score ABCD2 com interpretação prática e alertas de limitação clínica.",
  heroEyebrow: "AIT e risco precoce de AVC",
  heroDescription:
    "Score útil para estratificação inicial após AIT, integrando idade, pressão arterial, clínica neurológica, duração dos sintomas e diabetes.",
  heroHighlights: [
    "Mantém a prioridade de fraqueza unilateral sobre alteração de fala isolada.",
    "Mostra a pontuação de cada domínio com transparência.",
    "Reforça que o score não substitui investigação etiológica urgente.",
  ],
  resultMetricLabel: "ABCD2",
  actionLabel: "Calcular ABCD2",
  note: "Ferramenta de apoio à decisão. Não substitui julgamento clínico. Pacientes com achados de alto risco podem exigir conduta urgente mesmo com score não tão alto.",
  limitations: [
    "Não substitui investigação etiológica urgente, neuroimagem e estratificação vascular/cardioembólica.",
    "Pacientes com estenose carotídea significativa, fibrilação atrial ou lesão em imagem podem ser de alto risco independentemente do score.",
    "O ABCD2 ajuda na priorização, mas não deve atrasar tratamento e prevenção secundária.",
  ],
  references: [
    {
      label: "Validation and refinement of scores to predict very early stroke risk after transient ischaemic attack",
      href: "https://pubmed.ncbi.nlm.nih.gov/17030766/",
    },
    {
      label: "Diagnosis, Workup, Risk Reduction of Transient Ischemic Attack",
      href: "https://www.ahajournals.org/doi/10.1161/STR.0000000000000375",
    },
  ],
  sections: [
    {
      id: "risk",
      title: "Variáveis do score",
      description: "Preencha os domínios clássicos do ABCD2.",
    },
  ],
  fields: [
    {
      name: "age",
      label: "Idade",
      type: "number",
      sectionId: "risk",
      inputMode: "numeric",
      placeholder: "Ex.: 65",
      min: 18,
      max: 120,
      suffix: "anos",
    },
    {
      name: "systolicBloodPressure",
      label: "Pressão sistólica",
      type: "number",
      sectionId: "risk",
      inputMode: "numeric",
      placeholder: "Ex.: 150",
      min: 30,
      max: 300,
      suffix: "mmHg",
    },
    {
      name: "diastolicBloodPressure",
      label: "Pressão diastólica",
      type: "number",
      sectionId: "risk",
      inputMode: "numeric",
      placeholder: "Ex.: 95",
      min: 20,
      max: 200,
      suffix: "mmHg",
    },
    {
      name: "unilateralWeakness",
      label: "Fraqueza unilateral",
      type: "select",
      sectionId: "risk",
      options: yesNoOptions,
    },
    {
      name: "speechWithoutWeakness",
      label: "Alteração de fala sem fraqueza",
      type: "select",
      sectionId: "risk",
      options: yesNoOptions,
    },
    {
      name: "symptomDuration",
      label: "Duração dos sintomas",
      type: "number",
      sectionId: "risk",
      inputMode: "numeric",
      placeholder: "Ex.: 20",
      min: 0,
      max: 1440,
      suffix: "min",
    },
    {
      name: "diabetes",
      label: "Diabetes",
      type: "select",
      sectionId: "risk",
      options: yesNoOptions,
    },
  ],
  initialValues: {
    age: "",
    systolicBloodPressure: "",
    diastolicBloodPressure: "",
    unilateralWeakness: "",
    speechWithoutWeakness: "",
    symptomDuration: "",
    diabetes: "",
  },
};

export const calculatorManifest = abcd2Manifest;
