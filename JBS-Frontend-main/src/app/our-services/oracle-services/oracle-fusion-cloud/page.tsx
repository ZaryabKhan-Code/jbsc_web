"use client";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import { useState, useEffect } from "react";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import IntroSectionReverse from "@/components/OurServices/common/IntroSectionReverse";
import Image from "next/image";
import Head from "next/head";

const OracleFusionCloud = () => {
  const [, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100); // Delay for smooth transition on load
    return () => clearTimeout(timer);
  }, []);


const SteperDataTwo = {
    StepresOne: {
      title: "Why JBS Consulting?",
      descr: "JBS Consulting delivers enterprise-grade Oracle Fusion Cloud solutions, helping businesses streamline operations, enhance decision-making, and drive digital transformation with agility and efficiency.",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-fusion/Consultant.png",
          heading: "Expert Consultant Pool",
          description:
            "Oracle-certified professionals specializing in ERP, HCM, SCM, and Cloud Infrastructure.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-fusion/wide-expo.png",
          heading: "Industry-Wide Exposure",
          description:
            "Proven expertise across finance, healthcare, retail, manufacturing, and energy sectors.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-fusion/Experianced.png",
          heading: "25+ Years of Experience",
          description:
            "Deep experience in enterprise cloud adoption, integrations, and process automation.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-fusion/Cloud.png",
          heading: "Seamless Cloud Migrations",
          description:
            "End-to-end cloud strategy, deployment, and optimization for Oracle Cloud Infrastructure (OCI).",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-fusion/perfomance-driven.png",
          heading: "Performance-Driven Optimization",
          description:
            "Scalable, cost-effective solutions designed to reduce TCO and maximize ROI.",
        },
      ],
    },
    StepresTwo: {
      title: "",
      descr: "",
      box: "",
      items: [
        {
          icon: "",
          heading: "",
          description: "",
        },
      ],
    },
  };
  return (
    <>
    <Head>
        <title>Oracle Fusion Cloud - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/oracle-services/oracle-fusion-cloud" />
    </Head>
      <HeroSection
        backgroundImage="/assets/OurServices/Oracle-Services/cloud-fusion/Banner.jpg"
        heading="Oracle Fusion Cloud"
        isRounded={true}
      />
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <IntroSection
          text={{
            title: "Oracle Fusion Cloud",
            left: 35,
            heading: "Oracle Fusion Cloud",
            description:`In today's rapidly evolving business landscape, organizations require integrated, agile, and intelligent solutions to stay ahead. Oracle Fusion Cloud offers a comprehensive suite of applications designed to streamline operations across various domains, including Enterprise Resource Planning (ERP), Enterprise Performance Management (EPM), Supply Chain Management (SCM), Human Capital Management (HCM), Customer Experience (CX), and Cloud Infrastructure.<br>
<br>At JBS Consulting, we empower businesses with tailored Oracle Fusion Cloud solutions, streamlining operations, enhancing decision-making, and unlocking new growth opportunities through seamless integration and automation.`,
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-fusion/Oracle-Fusion-Cloud.png"
          imageAlt="Oracle Fusion Cloud"
        />
        <section className="max-w-6xl mx-auto pt-10 px-3 md:pt-10">
        <h3 className="text-3xl 2xl:text-4xl font-semibold text-center max-md:text-left px-4 text-[#069986] mb-2">JBS Oracle Fusion Cloud Services</h3>
      </section>
        <IntroSectionReverse
          text={{
            title: "Enterprise Resource Planning (ERP)",
            left: 35,
            heading: "Enterprise Resource Planning (ERP)",
            description: `
            <p class="mb-4">We provide end-to-end ERP solutions that integrate financial management, procurement, project management, and risk management. Our services enable businesses to automate manual processes, gain real-time insights, and adapt to market changes swiftly.</p>
            `
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-fusion/Enterprise-Resource-Planning.png"
          imageAlt="Enterprise Resource Planning (ERP)"
        />
</div> 
{/* Enterprise Performance Management (EPM) */}
<section className="max-w-full mx-auto pt-10 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/cloud-fusion/Enterprise-Performance-Management.jpg"}
              alt="Your-partner"
              layout="fill"
              objectFit="cover"
              objectPosition="center"
              priority
            />
          </div>
          {/* Content */}
          <div className="px-6 max-md:px-1 max-md:pt-4">
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Enterprise Performance Management (EPM)
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Our EPM services facilitate comprehensive planning, budgeting, and forecasting across all business functions. We help organizations streamline financial consolidation, enhance reporting accuracy, and make informed decisions based on real-time data.</p>
            <br></br> 
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Supply Chain Management (SCM)
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            We offer SCM solutions that connect your supply chain, enabling you to respond quickly to changing demand and supply conditions. Our services include supply chain planning, inventory management, manufacturing, maintenance, order management, logistics, and product lifecycle management.</p>
                   
          </div>
         </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <IntroSectionReverse
          text={{
            title: "Human Capital Management (HCM)",
            left: 35,
            heading: "Human Capital Management (HCM)",
            description:`
            <p class="mb-4">Our HCM services cover the entire employee lifecycle, from recruitment to retirement. We assist in implementing solutions that enhance talent acquisition, performance management, learning and development, and workforce analytics, ensuring your human resources are aligned with business objectives.</p>
            `
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-fusion/Human-Capital-Management.png"
          imageAlt="Human Capital Management (HCM)"
        />

        </div>

      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <CloudServicesStepres {...SteperDataTwo} />
      </div>
      
      <LastSectionGlobal
        title="Modernize and Scale with Oracle Fusion Cloud"
        description="Transform your enterprise with JBS Consulting's Oracle Fusion Cloud expertise. Future-ready, secure, and built for growth."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default OracleFusionCloud;
