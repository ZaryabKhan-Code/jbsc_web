import CounterSection from "@/components/CounterSection";
import Hero from "@/components/Hero";
import OurBlog from "@/components/OurBlog";
import IntroSection from "@/components/OurServices/common/IntroSection";
import OurServicesTabs from "@/components/OurServicesTabs";
import OurTeamSection from "@/components/OurTeamSection";
import Head from "next/head";

export default function Home() {
  return (
    
    <div>
      <Head>
        
        <title>JBS Consulting | AI-Driven Digital Transformation & Cloud Solutions Partner</title>
        <meta name="description" content="JBS Consulting empowers enterprises with AI-driven digital transformation, cloud solutions, and IT consulting. Partnered with SAP, Oracle, and Microsoft to drive innovation and scalable growth." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, JBS Consulting Riyadh, digital transformation Saudi Arabia, AI consulting KSA, cloud solutions Riyadh, IT consulting firm Saudi Arabia, Saudi Arabia SAP Oracle Microsoft partner, enterprise IT services Riyadh, business technology consulting KSA, AI solutions Riyadh, cloud migration experts Saudi Arabia, digital innovation firm GCC, technology consulting Saudi Arabia, AI strategy Riyadh, cloud computing KSA" />
        <link rel="canonical" href="https://jbsconsulting.co/" />
      </Head>
      <Hero />

      <div className="md:ml-[-40px] md:pr-[120px]">
      <IntroSection
            text={{
              title: "About Us",
              left: 10,
              heading: "About Us",
              description:
                "JBS Consulting combines decades of expertise with cutting-edge technology to deliver innovative solutions. We specialize in AI-driven strategies, cloud solutions, and end-to-end digital transformations. Trusted by global clients, we partner with industry leaders like SAP, Oracle, and Microsoft to empower businesses with seamless technology transitions and impactful results. At JBS Consulting, we deliver technology that works better.",
            }}
            imageSrc="/assets/HomePage-Aboutus.png"
            imageAlt="Cloud Security Services Image"
          />
          </div>
          <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <CounterSection />
        <OurServicesTabs />
        </div>
        <OurBlog />


        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <OurTeamSection />
      </div>
      

    </div>
  );
}
