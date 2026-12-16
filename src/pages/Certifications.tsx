import { Helmet } from "react-helmet-async";
import CertificationsSection from "@/components/CertificationsSection";

const Certifications = () => {
  return (
    <>
      <Helmet>
        <title>Certifications | Jignesh Ameta</title>
        <meta
          name="description"
          content="Certifications held by Jignesh Ameta including RHCSA (Red Hat Certified System Administrator) and Coursera credentials."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/certifications" />
      </Helmet>
      <CertificationsSection />
    </>
  );
};

export default Certifications;
