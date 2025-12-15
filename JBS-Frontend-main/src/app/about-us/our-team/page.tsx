import HeroSectionVid from "@/components/OurServices/common/HeroSectionVid";
import OurTeamPageSection from "@/components/OurTeamPage";
import Head from "next/head";


const OurTeam = () => {
  return (
    <>
    <Head>
        <title>JBS Consulting - Our Team</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/about-us/our-team" />
    </Head>

      <HeroSectionVid
        backgroundVideo="/assets/AboutUs/banner.mp4"
        heading="Our Teams"
        isRounded={true}
      />
      <OurTeamPageSection />

    </>
  );
};

export default OurTeam;
