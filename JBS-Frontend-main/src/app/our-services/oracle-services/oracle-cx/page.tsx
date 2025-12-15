"use client";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
// import { useState, useEffect } from "react";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import IntroSectionReverse from "@/components/OurServices/common/IntroSectionReverse";
import Image from "next/image";
import Head from "next/head";

const oraclecx = () => {
  // const [, setLoaded] = useState(false);
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setLoaded(true);
  //   }, 100); // Delay for smooth transition on load
  //   return () => clearTimeout(timer);
  // }, []);

  const SteperData = {
    StepresOne: {
      title: "Why Choose JBS Consulting for Oracle CX?",
      descr: "",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/ai.png",
          heading: "AI-Powered Personalization",
          description:
            "Leverage predictive analytics to deliver targeted customer experiences.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/sale.png",
          heading: "End-to-End Sales & Marketing Integration",
          description:
            "Align marketing, sales, and service for seamless customer journeys.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/engagement.png",
          heading: "Omnichannel Engagement",
          description:
            "Automate interactions across email, social, chat, and digital channels.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/enterprise.png",
          heading: "Enterprise-Grade Security & Compliance",
          description:
            "Ensure data privacy and compliance across global regulations.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/scale.png",
          heading: "Scalable & Future-Ready",
          description:
            "Build a connected customer experience platform that grows with your business.",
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

const SteperDataTwo = {
    StepresOne: {
      title: "Why JBS Consulting?",
      descr: "With 25+ years of expertise, JBS Consulting helps businesses modernize, automate, and optimize customer experience strategies using Oracle CX solutions.",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/oracle.png",
          heading: "Oracle-Certified CX Experts",
          description:
            "Deep experience across marketing, sales, and service automation.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/wide.png",
          heading: "Industry-Wide Expertise",
          description:
            "Proven success in retail, finance, manufacturing, and healthcare.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/Automated.png",
          heading: "AI & Automation Focused",
          description:
            "Delivering smart, predictive, and automated CX solutions.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/Seamless-data.png",
          heading: "Seamless Data Integration",
          description:
            "Connecting CX with ERP, SCM, and financial systems.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-cx/0/Roi.png",
          heading: "ROI-Driven Optimization",
          description:
            "Helping businesses boost revenue, increase conversions, and improve customer retention.",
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
        <title>Elevate Customer Engagement with Oracle CX - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/oracle-services/oracle-cx" />
    </Head>
      <HeroSection
        backgroundImage="/assets/OurServices/Oracle-Services/oracle-cx/0/Banner.jpg"
        heading="Elevate Customer Engagement with Oracle CX"
        isRounded={true}
      />
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <IntroSection
          text={{
            title: "Elevate Customer Engagement with Oracle CX",
            left: 35,
            heading: "AI-Driven, Data-Connected, and Personalized Experiences",
            description:`In today's digital-first world, customer experience (CX) defines brand success. Businesses need seamless, AI-powered interactions across marketing, sales, and service to drive loyalty, conversions, and revenue.<br><br>
            Oracle CX delivers an integrated, cloud-based platform that connects customer data, predictive analytics, and automation to create hyper-personalized experiences.<br><br>
            At JBS Consulting, we help enterprises implement, optimize, and scale Oracle CX solutions to transform customer interactions into long-term relationships. Whether you're looking to enhance marketing automation, boost sales efficiency, or optimize service operations, we ensure your Oracle CX investment works better.`
              }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-cx/0/AI-DrivenData-Connected.png"
          imageAlt="Elevate Customer Engagement with Oracle CX"
        />
        <CloudServicesStepres {...SteperData} />

        <section className="max-w-6xl mx-auto pt-10 px-3 md:pt-10">
        <h3 className="text-3xl 2xl:text-4xl font-semibold text-center max-md:text-left px-4 text-[#069986] mb-2">JBS Oracle CX Services</h3>
      </section>
        <IntroSectionReverse
          text={{
            title: "Marketing Automation with Oracle Eloqua",
            left: 35,
            heading: "Marketing Automation with Oracle Eloqua",
            description: `
            <p class="mb-4">Engage, nurture, and convert customers with AI-driven marketing campaigns.</p>
            `,
          bulletPoints: [
            `<span>AI-powered customer segmentation and targeting.</span>`,
            `<span>Omnichannel campaign automation across email, social, SMS, and paid media.</span>`,
            `<span>Predictive analytics for lead scoring and conversion optimization.</span>`,
            `<span>Seamless CRM and ERP integration for marketing-to-sales alignment.</span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-cx/0/Marketing-Automation.png"
          imageAlt="Marketing Automation with Oracle Eloqua"
        />
</div> 
{/* About us */}
      <section className="max-w-full mx-auto pt-10 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/oracle-cx/0/Sales-Performance-CRM-Optimization.png"}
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
            Sales Performance & CRM Optimization
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Empower sales teams with data-driven insights, automation, and intelligent lead management.</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Predictive lead scoring and real-time sales forecasting.</li>
              <li>Automated workflows to speed up deal closures.</li>
              <li>360-degree customer insights for smarter selling.</li>
              <li>Seamless integration with ERP and financial systems.</li>
            </ul><br></br> 
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            AI-Enhanced Customer Service
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Transform customer support with automation, self-service, and AI-powered interactions.</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>AI-driven case management for faster issue resolution.</li>
              <li>Self-service portals and virtual assistants to enhance customer support.</li>
              <li>Intelligent field service management for proactive issue handling.</li>
              <li>Customer sentiment analysis for better service strategies.</li>
            </ul>      
          </div>
        </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <IntroSectionReverse
          text={{
            title: "Customer Data Platform (CDP) & Analytics",
            left: 35,
            heading: "Customer Data Platform (CDP) & Analytics",
            description:`
            <p class="mb-4">Unlock real-time customer insights with unified data intelligence.</p>
            `,
          bulletPoints: [
            `<span><strong>Unified Data Access:</strong><br>AI-powered analytics to predict customer behavior.</span>`,
            `<span><strong>Scalable Architecture:</strong><br>Centralized customer profiles for hyper-personalized engagement.</span>`,
            `<span><strong>Scalable Architecture:</strong><br>Data enrichment tools to improve targeting and retention.</span>`,
            `<span><strong>Scalable Architecture:</strong><br>Seamless data integration with Oracle Cloud and third-party systems.</span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-cx/0/Customer-Data-Platform.png"
          imageAlt="Customer Data Platform (CDP) & Analytics"
        />

        </div>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <CloudServicesStepres {...SteperDataTwo} />
      </div>

        <LastSectionGlobal
        title="Elevate Your Customer Experience!"
        description="Choose JBS Oracle CX Services to transform your customer interactions into seamless, personalized journeys. A future-ready, AI-powered platform designed to enhance engagement, boost loyalty, and drive revenue growth—all while ensuring agility, scalability, and unmatched security."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default oraclecx;
