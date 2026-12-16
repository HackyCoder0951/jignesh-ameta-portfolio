import { Helmet } from "react-helmet-async";
import ExperienceSection from "@/components/ExperienceSection";

const Experience = () => {
  return (
    <>
      <Helmet>
        <title>Experience | Jignesh Ameta</title>
        <meta
          name="description"
          content="Professional experience of Jignesh Ameta, including his current role as a founding engineer at Appneural Pvt. Ltd."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/experience" />
      </Helmet>
      <ExperienceSection />
    </>
  );
};

export default Experience;
