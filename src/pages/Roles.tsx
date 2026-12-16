import { Helmet } from "react-helmet-async";
import RoleProfilesSection from "@/components/RoleProfilesSection";

const Roles = () => {
  return (
    <>
      <Helmet>
        <title>Role Profiles | Jignesh Ameta</title>
        <meta
          name="description"
          content="Jignesh Ameta's experience framed across DevOps/Cloud, Full Stack, IT Support, System Admin, and Network Engineer role profiles."
        />
        <link rel="canonical" href="https://hacky-coder.vercel.app/roles" />
      </Helmet>
      <RoleProfilesSection />
    </>
  );
};

export default Roles;
