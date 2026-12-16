import { Helmet } from "react-helmet-async";
import ProjectsSection from "@/components/ProjectsSection";

const Projects = () => {
  return (
    <>
      <Helmet>
        <title>Projects | Jignesh Ameta</title>
        <meta
          name="description"
          content="Featured projects built by Jignesh Ameta, spanning full stack development, backend APIs, and infrastructure automation."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/projects" />
      </Helmet>
      <ProjectsSection />
    </>
  );
};

export default Projects;
