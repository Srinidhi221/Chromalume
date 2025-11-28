export type ChromosomeSegmentType = "p" | "q" | "cen";

export interface ChromosomeSegment {
  id: string;
  label: string;
  type: ChromosomeSegmentType;
  length: number;
  stain: "light" | "dark" | "core";
  genes: string[];
  diseases: string[];
  description?: string;
}

export const chromosome17: ChromosomeSegment[] = [
  {
    id: "17p13.3",
    label: "17p13.3",
    type: "p",
    length: 0.5,
    stain: "dark",
    genes: ["PAFAH1B1"],
    diseases: ["Miller-Dieker Syndrome", "Potocki-Lupski Syndrome"],
  },
  {
    id: "17p13.2",
    label: "17p13.2",
    type: "p",
    length: 1.0,
    stain: "light",
    genes: ["KCNJ12"],
    diseases: [],
  },
  {
    id: "17p13.1",
    label: "17p13.1",
    type: "p",
    length: 0.5,
    stain: "dark",
    genes: ["TP53"],
    diseases: ["Li-Fraumeni Syndrome", "Smith-Magenis Syndrome"],
  },
  {
    id: "17p12",
    label: "17p12",
    type: "p",
    length: 0.3,
    stain: "light",
    genes: ["PMP22"],
    diseases: ["Charcot-Marie-Tooth Type 1A", "HNPP"],
  },
  {
    id: "17p11.2",
    label: "17p11.2",
    type: "p",
    length: 0.5,
    stain: "dark",
    genes: ["RAI1"],
    diseases: ["Smith-Magenis Syndrome"],
  },
  {
    id: "17p11.1",
    label: "17p11.1",
    type: "p",
    length: 0.4,
    stain: "light",
    genes: [],
    diseases: [],
  },
  {
    id: "CEN",
    label: "Centromere",
    type: "cen",
    length: 0.5,
    stain: "core",
    genes: [],
    diseases: ["Aneuploidy risk if segregation fails"],
  },
  {
    id: "17q11.1",
    label: "17q11.1",
    type: "q",
    length: 1.0,
    stain: "light",
    genes: [],
    diseases: [],
  },
  {
    id: "17q11.2",
    label: "17q11.2",
    type: "q",
    length: 0.4,
    stain: "dark",
    genes: ["NF1", "MYO1D"],
    diseases: ["Neurofibromatosis Type 1", "Familial Melanoma"],
  },
  {
    id: "17q12",
    label: "17q12",
    type: "q",
    length: 0.3,
    stain: "light",
    genes: ["HNF1B"],
    diseases: ["MODY Type 5"],
  },
  {
    id: "17q21.1",
    label: "17q21.1",
    type: "q",
    length: 0.25,
    stain: "dark",
    genes: ["MAPT"],
    diseases: ["Alzheimer's Disease", "Parkinson's Disease"],
  },
  {
    id: "17q21.2",
    label: "17q21.2",
    type: "q",
    length: 0.2,
    stain: "light",
    genes: ["KSR2"],
    diseases: ["Childhood Obesity", "Metabolic Syndrome"],
  },
  {
    id: "17q21.31",
    label: "17q21.31",
    type: "q",
    length: 0.3,
    stain: "dark",
    genes: ["CRHR1"],
    diseases: ["Kallmann Syndrome"],
  },
  {
    id: "17q22",
    label: "17q22",
    type: "q",
    length: 0.25,
    stain: "light",
    genes: ["COL1A1"],
    diseases: ["Osteogenesis Imperfecta"],
  },
  {
    id: "17q23.1",
    label: "17q23.1",
    type: "q",
    length: 0.3,
    stain: "dark",
    genes: ["STAT3"],
    diseases: ["Hyper-IgE Syndrome"],
  },
  {
    id: "17q25.3",
    label: "17q25.3",
    type: "q",
    length: 0.3,
    stain: "light",
    genes: ["SLC4A1"],
    diseases: ["Distal Renal Tubular Acidosis"],
  },
];




