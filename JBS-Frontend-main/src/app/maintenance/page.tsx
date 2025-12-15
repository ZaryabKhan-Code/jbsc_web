import HeroSection from "@/components/OurServices/common/HeroSection";
import Head from "next/head";

const Maintenance = () => {
  return (
    <>
    <Head>
      <meta name="robots" content="noindex" />
    </Head>
      <HeroSection
        backgroundImage="/assets/about-us-bg.avif"
        heading="Stay Tune! We are working to enhance our user experience."
        isRounded={true}
      />

      
    </>
  );
};

export default Maintenance;
