import HeroSectionVid from "@/components/OurServices/common/HeroSectionVid";
import IntroSection from "@/components/OurServices/common/IntroSection";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import LogoSlider from "@/components/OurServices/common/LogoSlider";
import TabsWithServices from "@/components/OurServices/TabsWithServices";
import Head from "next/head";

const partners = [
  "/assets/OurServices/vertitas.png",
  "/assets/OurServices/microsoft.png",
  "/assets/OurServices/oracle.png",
  "/assets/OurServices/sap.png",
   "/assets/OurServices/Barracuda.png",
  "/assets/OurServices/certiport.png",
];
const OurServices = () => {
  return (
    <>
    <Head>
        <title>JBS Consulting - Our Services</title>
        <meta name="description" content="Explore JBS Consulting's full suite of digital transformation services including cloud migration, AI-driven solutions, IT consulting, and enterprise modernization. Trusted partners of Microsoft, Oracle, and SAP." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, digital transformation services, AI solutions provider, cloud migration services, enterprise IT consulting, Microsoft partner, Oracle consulting, SAP implementation partner, business technology transformation, cloud modernization, digital strategy consulting, JBS Consulting services, AI consulting, IT modernization experts, cloud computing strategy" />
        <link rel="canonical" href="https://jbsconsulting.co/our-services" />
      </Head>
      <HeroSectionVid
        backgroundVideo="/assets/OurServices/banner.mp4"
        heading="Our Services"
        isRounded={true}
      />
      <div className="px-4 md:px-4 lg:px-4 space-y-16 xl:px-8 2xl:px-16">
      <IntroSection
            text={{
              title: "Introduction to Our Services",
              left: 10,
              heading: "Introduction to Our Services",
              description:
                "We are dedicated to providing the best service for our customers. Our mission is to deliver top-notch solutions tailored to your needs. We pride ourselves on innovation, quality, and excellence. We are dedicated to providing the best service for our customers. Our mission is to deliver top-notch solutions tailored to your needs. We pride ourselves on innovation, quality, and excellence.",
            }}
            imageSrc="/assets/OurServices/OurServiceMain.png"
            imageAlt="Cloud Security Services Image"
          />
        
        <TabsWithServices />
        
        {/* Partners */}
      <section className="max-w-6xl mb-16 mx-auto">
        <LogoSlider
          logos={partners}
          slideInterval={4000}
          textColor="text-gray-900"
        />
      </section>
      
      </div>
      <LastSectionGlobal
        title="Take the Next Step!"
        description="Want to know more about our services. Contact us today!"
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default OurServices;
