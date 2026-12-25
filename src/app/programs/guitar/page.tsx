import type { Metadata } from "next";
import { getProgramBySlug } from "@/data/programs";
import { ProgramDetailTemplate } from "@/components/programs/ProgramDetailTemplate";

const program = getProgramBySlug("guitar")!;

export const metadata: Metadata = {
  title: program.name,
  description: `${program.tagline} Explore the 7-module ${program.name} curriculum, outcomes, and exam preparation at ZUNOOO.`,
};

export default function GuitarProgramPage() {
  return <ProgramDetailTemplate program={program} />;
}
