"use client";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import { useState, useEffect } from "react";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import IntroSectionReverse from "@/components/OurServices/common/IntroSectionReverse";
import Image from "next/image";
import Head from "next/head";

const OracleEBS = () => {
  const [, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100); // Delay for smooth transition on load
    return () => clearTimeout(timer);
  }, []);

  const SteperData = {
    StepresOne: {
      title: "Why Choose JBS Consulting for Oracle EBS?",
      descr: "Modernize, optimize, and future-proof your enterprise applications with JBS Consulting.",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/seamless.png",
          heading: "Seamless Implementation & Upgrades ",
          description:
            "Get up and running with the latest Oracle EBS version without disrupting business operations.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/end-to-end.png",
          heading: "End-to-End Integration",
          description:
            "Unify your Oracle EBS with Oracle Cloud, Fusion Middleware, third-party apps, and legacy systems.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/database.png",
          heading: "High-Performance Database Management",
          description:
            "Ensure optimal speed, reliability, and security with Oracle's robust database ecosystem.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/cost-eff.png",
          heading: "Cost-Efficient Cloud Migrations",
          description:
            "Move to Oracle Cloud Infrastructure (OCI) or hybrid models to reduce operational costs.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/security.png",
          heading: "Security & Compliance First",
          description:
            "Protect your critical business applications with enterprise-grade security and compliance controls.",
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
      descr: "JBS Consulting brings 25+ years of expertise in Oracle EBS implementations, upgrades, and integrations, helping businesses optimize enterprise operations with scalability, security, and efficiency.",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/Expert.png",
          heading: "Expert Consultant Pool",
          description:
            "Oracle-certified experts with deep technical and functional knowledge.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/Scalability.png",
          heading: "Industry-Wide Exposure",
          description:
            "Proven success across finance, manufacturing, retail, healthcare, and energy.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/experianced.png",
          heading: "Decades of Experience",
          description:
            "25+ years in enterprise application transformation and process automation.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/Seamless-data.png",
          heading: "Seamless Upgrades & Migrations",
          description:
            "Smooth transitions to the latest Oracle EBS version or Oracle Cloud.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/oracle-ebs/0/perfomance.png",
          heading: "Performance-Driven Optimization",
          description:
            "Custom solutions to enhance efficiency, reduce costs, and maximize ROI.",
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
        <title>Oracle E-Business Suite - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/oracle-services/oracle-ebs" />
    </Head>
      <HeroSection
        backgroundImage="/assets/OurServices/Oracle-Services/oracle-ebs/0/banner.jpg"
        heading="Oracle E-Business Suite (EBS)"
        isRounded={true}
      />
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <IntroSection
          text={{
            title: "Oracle EBS",
            left: 35,
            heading: "End-to-End Enterprise Solutions Built for Your Business",
            description:
              "In today's competitive landscape, enterprises need agile, scalable, and high-performance solutions to manage complex business processes efficiently. Oracle E-Business Suite (EBS) provides a comprehensive, integrated platform that streamlines operations across finance, supply chain, HR, and more.<br><br>At JBS Consulting, we ensure that your Oracle EBS investment works better. From implementation to integration, migration, and ongoing optimization. Our deep expertise and strategic approach help enterprises reduce operational complexity, enhance security, and drive cost efficiency.",
          }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-ebs/0/End-to-End-Enterprise.jpg"
          imageAlt="Oracle APEX Application Development"
        />
        <CloudServicesStepres {...SteperData} />

        <section className="max-w-6xl mx-auto pt-10 px-3 md:pt-10">
        <h3 className="text-3xl 2xl:text-4xl font-semibold text-center max-md:text-left px-4 text-[#069986] mb-2">JBS Oracle EBS Services</h3>
      </section>
      {/* Oracle EBS Implementation & Optimization */}
        <IntroSectionReverse
          text={{
            title: "Oracle EBS Implementation & Optimization",
            left: 35,
            heading: "Oracle EBS Implementation & Optimization",
            description: `
              <p class="mb-4">Maximize your Oracle EBS investment with a full suite of implementation and support services. Whether you're deploying EBS for the first time or optimizing existing systems, we ensure:</p>
            `,
            bulletPoints: [
              `<span>Tailored configurations that align with your unique business needs.</span>`,
              `<span>Seamless data migration from legacy systems without downtime.</span>`,
              `<span>Continuous performance tuning for peak efficiency.</span>`,
            ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-ebs/0/EBS-Implementation.jpg"
          imageAlt="Oracle EBS Implementation & Optimization"
        />
</div> 
{/* Oracle Database Management and Oracle Engineered Systems */}
      <section className="max-w-full mx-auto pt-10 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/oracle-ebs/0/Oracle-Database-Management.jpg"}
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
            Oracle Database Management
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Your Oracle database is the backbone of your business. We make sure it stays secure, scalable, and high-performing. Our experts handle:</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Standard deployments & advanced configurations for optimal performance.</li>
              <li>Ongoing monitoring & database health checks to prevent downtime.</li>
              <li>Data security and compliance to protect sensitive business information.</li>
            </ul><br></br> 
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Oracle Engineered Systems
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            We configure, optimize, and integrate Oracle Engineered Systems to deliver the best possible performance and value.</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Maximized processing power for mission-critical applications.</li>
              <li>Seamless integration with your broader IT infrastructure.</li>
              <li>Optimized storage & computing resources for high-volume data environments.</li>
            </ul>        
          </div>
          
        </div>
      </section>
{/* Oracle Fusion Middleware Integration */}
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10 md:pb-0">
        <IntroSectionReverse
          text={{
            title: "Oracle Fusion Middleware Integration",
            left: 35,
            heading: "Oracle Fusion Middleware Integration",
            description: `
              <p class="mb-4">Enterprises often struggle with fragmented systems and disconnected data sources. With Oracle Fusion Middleware, we help:</p>
              `,
            bulletPoints: [
              `<span>Integrate complex application environments to create a unified IT ecosystem.</span>`,
              `<span>Enable real-time data flow for smarter business decisions.</span>`,
              `<span>Ensure smooth & scalable implementation with minimal disruption.</span>`,
            ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/oracle-ebs/0/Oracle-Fusion-Middleware.jpg"
          imageAlt="Oracle Fusion Middleware Integration"
        />

        </div>

{/* Oracle Cloud Migration & Hybrid Solutions and Enterprise-Grade Security & Compliance */}
<section className="max-w-full mx-auto pt-0 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/oracle-ebs/0/Exadata-Cloud-Service.png"}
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
            Oracle Cloud Migration & Hybrid Solutions
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Looking to move Oracle EBS to the cloud? We offer a risk-free, cost-efficient migration strategy tailored to your needs.</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Seamless transition to Oracle Cloud (OCI), hybrid, or on-prem environments.</li>
              <li>Leverage Oracle SaaS, PaaS, and IaaS offerings to improve efficiency.</li>
              <li>Reduce infrastructure costs while enhancing performance and security.</li>
            </ul><br></br> 
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Enterprise-Grade Security & Compliance
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            Data security is non-negotiable for enterprises operating in regulated industries. Our Oracle security experts help:</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Identify vulnerabilities and mitigate risks across your Oracle EBS environment.</li>
              <li>Implement compliance frameworks for GDPR, SOC, HIPAA, and other standards.</li>
              <li>Ensure high-availability disaster recovery solutions to protect business continuity.</li>
            </ul>        
          </div>
         </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <CloudServicesStepres {...SteperDataTwo} />
      </div>
      
      <LastSectionGlobal
        title="Transform Your Enterprise with Oracle EBS"
        description="Leverage JBS Consulting's expertise to transform your Oracle EBS environment with future-ready solutions."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default OracleEBS;
