import { Helmet } from "react-helmet-async";
import EducationSection from "@/components/EducationSection";
import CertificationsSection from "@/components/CertificationsSection";

const Education = () => {
  return (
    <>
      <Helmet>
        <title>Education | Jignesh Ameta</title>
        <meta
          name="description"
          content="Academic background of Jignesh Ameta: Master of Computer Applications (MCA) and Bachelor of Computer Applications (BCA) from Mohan Lal Sukhadia University, plus RHCSA and Coursera certifications."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/education" />
      </Helmet>
      <EducationSection />
      <CertificationsSection />
    </>
  );
};

export default Education;
