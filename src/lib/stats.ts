import { projects } from "@/data/projects";
import { experiences } from "@/components/ExperienceSection";
import { headlineCert, courseraCerts } from "@/components/CertificationsSection";

/** Earliest 4-digit year found across all experience periods. */
function earliestExperienceYear(): number {
  const years = experiences
    .flatMap((exp) => exp.period.match(/\d{4}/g) ?? [])
    .map(Number);
  return years.length > 0 ? Math.min(...years) : new Date().getFullYear();
}

export function getRealStats() {
  return {
    projectCount: projects.length,
    certificationCount: courseraCerts.length + 1, // + headline RHCSA cert
    yearsActive: Math.max(1, new Date().getFullYear() - earliestExperienceYear()),
    headlineCert,
  };
}
