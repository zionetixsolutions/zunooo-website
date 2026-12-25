import type { Metadata } from "next";
import { getProgramBySlug } from "@/data/programs";
import { ProgramDetailTemplate } from "@/components/programs/ProgramDetailTemplate";

const program = getProgramBySlug("carnatic-vocal")!;

export const metadata: Metadata = {
  title: program.name,
  description: `${program.tagline} Explore the 12-module ${program.name} curriculum from Sarali Varisai through Kritis and Manodharma at ZUNOOO.`,
};

export default function CarnaticVocalProgramPage() {
  return <ProgramDetailTemplate program={program} />;
}
