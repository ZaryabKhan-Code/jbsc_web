"use client";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import { useState, useEffect } from "react";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import IntroSectionReverse from "@/components/OurServices/common/IntroSectionReverse";
import Image from "next/image";
import Head from "next/head";

const OracleCloudInfrastructure = () => {
  const [, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100); // Delay for smooth transition on load
    return () => clearTimeout(timer);
  }, []);

  const SteperData = {
    StepresOne: {
      title: "JBS Consulting Services",
      descr: "We offer a comprehensive suite of services to help you harness the full potential of OCI, ExaCS, and ExaCC",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/strategy.png",
          heading: "Cloud Strategy and Consulting",
          description:
            "Our experts collaborate with you to develop a tailored cloud strategy that aligns with your business objectives, ensuring a seamless transition to the cloud.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/migration.png",
          heading: "Migration Services",
          description:
            "We facilitate smooth migration of your existing applications and workloads to OCI, ExaCS, or ExaCC, minimizing downtime and ensuring data integrity throughout the process.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/infrastructure.png",
          heading: "Infrastructure Management",
          description:
            "Post-migration, we provide ongoing management and optimization of your cloud infrastructure, ensuring it operates at peak performance and remains cost-effective.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/security.png",
          heading: "Security and Compliance",
          description:
            "Leveraging robust security features, we implement comprehensive security measures to protect your data and ensure compliance with industry regulations.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/backup.png",
          heading: "Disaster Recovery and Backup Solutions",
          description:
            "We design and implement disaster recovery plans and backup solutions to safeguard your business continuity in the face of unforeseen events.",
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
      descr: "JBS Consulting brings deep expertise in Oracle Cloud Infrastructure (OCI), Exadata Cloud Service (ExaCS), and Exadata Cloud@Customer (ExaCC) to help businesses modernize, scale, and optimize their IT environments with high-performance cloud solutions.",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/expert.png",
          heading: "Expert Consultant Pool",
          description:
            "Oracle-certified cloud specialists with deep knowledge of OCI, ExaCS, and ExaCC.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/wide.png",
          heading: "Industry-Wide Exposure",
          description:
            "Proven success across finance, healthcare, retail, manufacturing, and telecom industries.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Proven-Oracle-Expertise.png",
          heading: "25+ Years of Experience",
          description:
            "A trusted partner in enterprise cloud transformation, hybrid migrations, and performance optimization.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Seamless-data.png",
          heading: "Seamless Cloud Migrations",
          description:
            "Expertise in on-prem to cloud transitions, hybrid cloud strategies, and workload optimization.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/cloud-infrastructure/0/perfomance.png",
          heading: "Performance-Driven Optimization",
          description:
            "Ensuring high availability, cost efficiency, and security-first cloud operations.",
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
        <title>Oracle Cloud Infrastructure - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/oracle-services/oracle-cloud-infrastructure" />
    </Head>
      <HeroSection
        backgroundImage="/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Banner.jpg"
        heading="Oracle Cloud Infrastructure"
        isRounded={true}
      />
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <IntroSection
          text={{
            title: "Oracle Cloud Infrastructure",
            left: 35,
            heading: "Enterprise-Grade Cloud Solutions with Oracle Cloud Infrastructure (OCI)",
            description:
              "In today's rapidly evolving digital landscape, a robust and efficient cloud infrastructure is essential for businesses aiming to stay competitive. At JBS Consulting, we specialize in delivering comprehensive cloud solutions, leveraging the power of Oracle Cloud Infrastructure (OCI), Exadata Cloud Service (ExaCS), and Exadata Cloud@Customer (ExaCC) to transform and optimize your IT operations.",
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Enterprise-Grade-Cloud.png"
          imageAlt="Oracle Cloud Infrastructure"
        />
        <CloudServicesStepres {...SteperData} />

        <IntroSectionReverse
          text={{
            title: "Oracle Cloud Infrastructure (OCI)",
            left: 35,
            heading: "Oracle Cloud Infrastructure (OCI)",
            description: `
            <p class="mb-4">OCI is a next-generation cloud platform designed to run any application faster and more securely, all while offering cost advantages. Key benefits include:</p>
            `,
          bulletPoints: [
            `<span><strong>Global Reach with Consistent Services:</strong><br>OCI operates across 50 public cloud regions in 25 countries, each offering a consistent set of over 100 cloud services. This extensive network ensures that businesses can deploy applications globally with uniform performance and reliability.</span>`,
            `<span><strong>Cost Efficiency:</strong><br>OCI offers significant cost savings compared to other cloud providers, enabling businesses to allocate resources more effectively, driving innovation and growth. </span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Oracle-Cloud-Infrastructure.png"
          imageAlt="Oracle Cloud Infrastructure (OCI)"
        />
</div> 
{/* About us */}
      <section className="max-w-full mx-auto pt-10 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Exadata-Cloud-Service.png"}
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
            Exadata Cloud Service (ExaCS)
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            ExaCS provides Oracle Exadata&apos;s performance and availability in a cloud service, enabling organizations to run Oracle databases with the highest performance and availability. Key features include:</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li><strong>High-Performance Architecture:</strong><br></br>ExaCS integrates the latest processors in database servers and intelligent storage servers, providing higher per-core performance.</li>
              <li><strong>Scalability:</strong><br></br>Organizations can start with a base configuration and expand storage capacity and processing capabilities as needed.</li>
            </ul>         
          </div>
        </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <IntroSectionReverse
          text={{
            title: "Exadata Cloud@Customer (ExaCC)",
            left: 35,
            heading: "Exadata Cloud@Customer (ExaCC)",
            description:`
            <p class="mb-4">ExaCC brings Oracle's cloud database capabilities into your data center, combining the benefits of cloud with on-premises control. Key advantages include:</p>
            `,
          bulletPoints: [
            `<span><strong>Data Residency Compliance:</strong><br>ExaCC allows organizations to meet strict data residency and latency requirements by keeping data on-premises while leveraging cloud automation and consumption-based pricing.</span>`,
            `<span><strong>Seamless Integration:</strong><br>ExaCC integrates with existing on-premises systems and data sources, providing consistent experience across environments.</span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/cloud-infrastructure/0/Exadata-Cloud.png"
          imageAlt="Exadata Cloud@Customer (ExaCC)"
        />

        </div>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <CloudServicesStepres {...SteperDataTwo} />
      </div>

        <LastSectionGlobal
        title="Take The Next Step!"
        description="Deploy JBS Oracle Cloud Infrastructure (OCI) to unlock unmatched performance, security, and scalability for your business. Built for innovation, OCI delivers high-performance computing, AI-driven automation, and cost-efficient cloud solutions—helping you future-proof your IT ecosystem."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default OracleCloudInfrastructure;
