import { Helmet } from "react-helmet-async";
import SkillsSection from "@/components/SkillsSection";

const Skills = () => {
  return (
    <>
      <Helmet>
        <title>Skills | Jignesh Ameta</title>
        <meta
          name="description"
          content="Technical skills of Jignesh Ameta across programming, backend, infrastructure, DevOps, observability, networking, and AI tooling."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/skills" />
      </Helmet>
      <SkillsSection />
    </>
  );
};

export default Skills;
