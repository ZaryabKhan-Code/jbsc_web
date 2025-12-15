"use client";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import { useState, useEffect } from "react";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import IntroSectionReverse from "@/components/OurServices/common/IntroSectionReverse";
import Image from "next/image";
import MSCardCardSection from "@/components/OurServices/common/OracleCardHover";
import Head from "next/head";

const APEXApplicationDevelopment = () => {
  const [, setLoaded] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100); // Delay for smooth transition on load
    return () => clearTimeout(timer);
  }, []);

  const SteperData = {
    StepresOne: {
      title: "Why Oracle APEX with JBS Consulting",
      descr: "",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Innovation.png",
          heading: "AI-Driven Innovation",
          description:"Harness AI, automation, and analytics to power smarter decision-making.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Faster-Development-Lower-Costs.png",
          heading: "Faster Development, Lower Costs",
          description:
            "Build applications 20x faster with minimal coding effort.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Seamless-Integration.png",
          heading: "Seamless Integration",
          description:
            "Connect to Oracle databases, third-party services, and legacy systems effortlessly.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Scalability.png",
          heading: "Scalability & Performance",
          description:
            "Optimized for high-performance applications with minimal infrastructure overhead.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/security.png",
          heading: "Enterprise-Grade Security",
          description:
            "Built-in security features ensure compliance and data protection.",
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
      descr: "As a trusted Oracle partner, JBS Consulting brings decades of expertise in digital transformation, cloud adoption, and enterprise application development. Our advisory-driven approach ensures that your Oracle APEX strategy is:",
      box: "",
      items: [
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Tailored-Solutions.png",
          heading: "Bespoke & Tailored Solutions",
          description:
            "Custom-built applications designed to fit your unique business needs, ensuring optimal performance and efficiency.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Maximized-ROI.png",
          heading: "Maximized ROI",
          description:
            "Achieve faster deployments, reduced costs, and superior business outcomes.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Scalable-Future-Ready.png",
          heading: "Scalable & Future-Ready",
          description:
            "Built to grow with your business and adapt to evolving needs.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Enterprise-Grade-Security.png",
          heading: "Enterprise-Grade Security & Compliance",
          description:
            "Aligned with the highest industry standards for data protection.",
        },
        {
          icon: "/assets/OurServices/Oracle-Services/apex-application/0/Agile-Innovative.png",
          heading: "Agile & Innovative",
          description:
            "Rapid development cycles enable continuous improvement and business agility.",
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
        <title>Oracle APEX Application Development - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/oracle-services/apex-application-development" />
    </Head>
      <HeroSection
        backgroundImage="/assets/OurServices/Oracle-Services/apex-application/0/Banner.jpg"
        heading="Oracle APEX Application Development"
        isRounded={true}
      />
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
        <IntroSection
          text={{
            title: "Oracle APEX Application Development",
            left: 35,
            heading: "Fast, Scalable, and Enterprise-Ready",
            description:
              "In today's fast-paced digital landscape, organizations need agile, scalable, and secure application development. Oracle APEX enables businesses to build modern, enterprise-grade applications with a low-code approach. Reducing complexity, accelerating time-to-market, and enhancing business outcomes. At JBS Consulting, we bring a strategic advisory approach to low-code transformation, ensuring innovation, scalability, and seamless integration into your enterprise ecosystem.",
          }}
          imageSrc="/assets/OurServices/Oracle-Services/apex-application/0/5.png"
          imageAlt="Oracle APEX Application Development"
        />
        <CloudServicesStepres {...SteperData} />

        <section className="max-w-6xl mx-auto pt-10 px-3 md:pt-10">
        <h3 className="text-3xl 2xl:text-4xl font-semibold text-center max-md:text-left px-4 text-[#069986] mb-2">Business Benefits: Accelerated Development & Cost Efficiency</h3>
      </section>
        <IntroSectionReverse
          text={{
            title: "Rapid Application Development",
            left: 35,
            heading: "Rapid Application Development",
            description: `<p class="mb-4">Oracle APEX offers a low-code, browser-based environment that significantly reduces development time. By eliminating up to 98% of hand coding, developers can focus on solving business problems rather than dealing with complex code structures. This streamlined approach enables:</p>`,
          bulletPoints: [
            `<span><strong>Faster Prototyping and Deployment:</strong><br>Quickly transform ideas into functional applications without extensive coding.</span>`,
            `<span><strong>Simplified Maintenance:</strong><br>Reduced codebase complexity leads to easier updates and scalability.</span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/apex-application/0/4.png"
          imageAlt="Rapid Application Development"
        />
</div> 
{/* About us */}
      <section className="max-w-full mx-auto pt-10 md:px-24 px-6 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[100%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/apex-application/0/2.png"}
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
            Cost Optimization
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            There are no separate fees for APEX itself, costs are only associated with the underlying Oracle Database license and infrastructure. It is included with all Oracle Database editions (Enterprise, Standard, Express, and Autonomous).</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Accelerate time-to-market by reducing development cycles with an intuitive low-code platform, eliminating coding complexity.</li>
              <li>Optimize costs with no additional user licensing fees, maximizing your technological investment.</li>
            </ul>
            <br></br><span className="text-[#069986] font-semibold">Oracle APEX applications are designed to be lightweight and efficient, resulting in:</span><br></br>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Lower CPU and memory consumption compared to traditional web applications.</li>
              <li>High scalability, allowing more concurrent users without needing significant infrastructure upgrades.</li>
              <li>Optimized performance due to APEX&apos;s tight integration with the Oracle Database, reducing the need for middleware or additional processing layers.</li>
            </ul>            
          </div>
        </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <IntroSectionReverse
          text={{
            title: "Enhanced Integration and Scalability",
            left: 35,
            heading: "Enhanced Integration and Scalability",
            description:`
            <p class="mb-4">Oracle APEX seamlessly integrates with various data sources, including Oracle databases and external services, enabling businesses to build comprehensive applications that scale with organizational growth. Benefits include:</p>
            `,
          bulletPoints: [
            `<span><strong>Unified Data Access:</strong><br>Incorporate data from multiple systems to create cohesive dashboards and reports.</span>`,
            `<span><strong>Scalable Architecture:</strong><br>Design applications that can effortlessly handle increasing data volumes and user loads.</span>`,
          ]
          }}
          imageSrc="/assets/OurServices/Oracle-Services/apex-application/0/1.png"
          imageAlt="Enhanced Integration and Scalability"
        />

        </div>
        <MSCardCardSection />
{/* About us */}
<section className="max-w-6xl mx-auto md:mt-8 py-10 px-3 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full md:w-[90%] h-64 md:h-96 lg:h-[500px]">
            <Image
              src={"/assets/OurServices/Oracle-Services/apex-application/0/3.png"}
              alt="Your-partner"
              layout="fill"
              objectFit="cover"
              objectPosition="center"
              priority
            />
          </div>
          {/* Content */}
          <div className="px-6">
            {/* Line Before Overview */}
            <div className="flex items-center gap-4">
              <span className="h-0.5 w-12 bg-teal-600"></span>
              <h2 className="text-lg font-semibold text-teal-600">Innovate@ PACE</h2>
            </div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">
            Driving Digital Acceleration with Low-Code
            </h3>
            <p className="text-gray-600 font-normal text-lg md:text-[16px]">
            With Oracle APEX, your business can rapidly prototype, test, and deploy applications, delivering innovation at scale while minimizing IT overhead.</p>
            <ul className="list-disc pl-6 pt-4 space-y-2 text-gray-600 text-[16px] 2xl:text-[16px]">
              <li>Adopt design thinking-led innovation for next-gen application experiences.</li>
              <li>Develop agile, cloud-native applications that integrate seamlessly into Oracle Cloud and multi-cloud environments.</li>
              <li>Implement data-driven insights to enhance decision-making and automation.</li>
              <li>Establish governance and security best practices for enterprise-wide adoption.</li>
            </ul>

            
          </div>
        </div>
      </section>
      <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16 pb-10">
      <CloudServicesStepres {...SteperDataTwo} />
      </div>

        <LastSectionGlobal
        title="Take The Next Step!"
        description="Choose JBS Oracle APEX Services as the platform for your custom business applications. A future-ready, scalable, and secure solution built to adapt to evolving business needs, leverage emerging technologies, and drive long-term innovation while ensuring cost efficiency."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default APEXApplicationDevelopment;
