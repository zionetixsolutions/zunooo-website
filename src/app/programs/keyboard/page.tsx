import type { Metadata } from "next";
import { getProgramBySlug } from "@/data/programs";
import { ProgramDetailTemplate } from "@/components/programs/ProgramDetailTemplate";

const program = getProgramBySlug("keyboard")!;

export const metadata: Metadata = {
  title: program.name,
  description: `${program.tagline} Explore the 7-module ${program.name} curriculum and creative accompaniment outcomes at ZUNOOO.`,
};

export default function KeyboardProgramPage() {
  return <ProgramDetailTemplate program={program} />;
}
