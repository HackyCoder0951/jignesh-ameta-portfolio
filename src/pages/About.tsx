import { Helmet } from "react-helmet-async";
import RoleProfilesSection from "@/components/RoleProfilesSection";
import ExperienceSection from "@/components/ExperienceSection";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Me | Jignesh Ameta</title>
        <meta
          name="description"
          content="Jignesh Ameta's professional profile across DevOps/Cloud, Full Stack, IT Support, System Admin, and Network Engineer role framings, plus his work experience history."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/about" />
      </Helmet>
      <RoleProfilesSection />
      <ExperienceSection />
    </>
  );
};

export default About;
