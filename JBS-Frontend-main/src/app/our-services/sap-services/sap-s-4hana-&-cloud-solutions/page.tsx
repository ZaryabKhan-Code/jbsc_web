import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import ServicesSectionBox from "@/components/OurServices/common/ServicesSectionBox";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapS4HANACloudSolutions = () => {
  const KeyThreats = [
    {
      title: "Enterprise-Ready Cloud ERP",
      description:
        "Transition to a cloud-based ERP with built-in AI and automation for enhanced operational efficiency.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/enterprise-ready-cloud-trp.jpg",
    },
    {
      title: "Flexible Deployment",
      description:
        "Choose from public, private, or hybrid cloud environments to match your business needs.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/flexible-deployment.jpg",
    },
    {
      title: "Predictive Analytics",
      description:
        "Leverage in-memory computing to analyze data in realtime for faster decision-making.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/predictive-analytics.jpg",
    },
    {
      title: "Scalability & Performance",
      description:
        "Easily adapt and scale your ERP as your business evolves.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/scalibility-and-performance.jpg",
    },{
      title: "Seamless User Experience",
      description:
        "Utilize SAP Fiori UI for an intuitive, modern user experience.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/seamless-user-experience.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Real-Time Insights",
      description:
        "Gain instant visibility into operations with AI-driven analytics.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/Real-Time-Insights.png",
    },
    {
      title: "Lower Total Cost of Ownership",
      description:
        "Reduce hardware and infrastructure costs with cloud-based deployment.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/Lower-Total-Cost-of-Ownership.png",
    },
    {
      title: "Faster Business Processes",
      description:
        "In-memory computing accelerates order processing, financial closing, and supply chain execution.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/Faster-Business-Process.png",
    },{
      title: "AI & Machine Learning",
      description:
        "Automate complex workflows and predictive decision making.",
      image:
        "/assets/OurServices/Sap-Services/s4hana-cloud/AI-Machine-&-Learning.png",
    },
    
  ];
  const services = [
    {
      title: "SAP Ariba",
      description:
        "Automate procurement and supply chain processes with seamless integration.",
      icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Arabia.png",
    },
    {
      title: "SAP Success Factors",
      description:
        "Optimize HR management with cloud-based talent and workforce solutions.",
      icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Success-Factors.png",
    },
    {
      title: "SAP Analytics Cloud (SAC)",
      description:
        "Advanced BI, analytics, and AI-powered insights in one platform.",
      icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Analytics-Cloud-(SAC).png",
    },{
      title: "SAP CX & Customer Engagement",
      description:
        "Improve customer experience with AIdriven personalization.",
      icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-CX-&-Customer-Engagement.png",
    },
    {
      title: "SAP Integrated Business Planning (IBP)",
      description:
        "Real-time demand planning and predictive forecasting.",
      icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Integrated-Business-Planning-(IBP).png",
    },
  ];

  const SteperData = {
    StepresOne: {
      title: "Carveouts, Upgrades & Conversions",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Greenfield-implementation.png",
          heading: "Greenfield Implementations",
          description:
            "Deploy a new S/4HANA system from scratch, tailored to your needs.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Brown-Filed-Migrations.png",
          heading: "Brownfield Migrations",
          description:
            "Upgrade existing SAP environments with minimalbusiness disruption.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Selective-Data-Transition.png",
          heading: "Selective Data Transition",
          description:
            "Migrate only critical business data for a costeffective transformation.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-ECC-to Hanna-Conversion.png",
          heading: "SAP ECC to S/4HANA Conversion",
          description:
            "Seamlessly transition from legacy SAP ECC to the latest S/4HANA architecture.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Cloud-Integrations.png",
          heading: "SAP Cloud Integration",
          description:
            "Ensure smooth connectivity across SAP and thirdparty cloud platforms.",
        },
      ],
    },
    StepresTwo: {
      title: "",
      descr: "",
      box: "5",
      items: [],
    },
  };
  const LastSteperData = {
    StepresOne: {
      title: "Why Choose JBS Consulting?",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Proven-SAP-Leadership.png",
          heading: "Proven SAP Leadership",
          description:
            "Led Pakistan's largest full-suite S/4HANA implementation, covering 67 entities across multiple industries.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Expertise-in-Cloud-Transformation.png",
          heading: "Expertise in Cloud Transformations",
          description:
            "Deep knowledge in hybrid and multicloud strategies, integrating AWS, Azure, and SAP Cloud.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Industry-Specific-Soultion.png",
          heading: "Industry-Specific Solutions",
          description:
            "Tailored S/4HANA deployments for manufacturing, finance, retail, and utilities.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/Seamless-Data-Migrations.png",
          heading: "Seamless Data Migrations",
          description:
            "Specialized in Greenfield, Brownfield, and Hybrid migration models.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/s4hana-cloud/SAP-Certified-Conusltants.png",
          heading: "SAP-Certified Consultants",
          description:
            "A team of SAP-certified professionals ensuring compliance and quality.",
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
        <title>SAP S/4HANA & Cloud Solution - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-s-4hana-&-cloud-solutions" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/s4hana-cloud/Banner.jpg"
        heading="SAP S/4HANA & Cloud Solution"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP S/4HANA & Cloud",
              left: 45,
              heading: "Accelerate Business Transformation with SAP S/4HANA & Cloud",
              description:
                "As enterprises face increasing market pressures, the need for scalable, intelligent, and real-time business operations is greater than ever. SAP S/4HANA and cloud solutions provide the foundation for agility, efficiency, and intelligent decision-making. JBS Consulting helps businesses migrate to SAP S/4HANA, ensuring cloud adoption, system modernization, and enhanced business performance with AI-driven insights.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/s4hana-cloud/thumb.png"
            imageAlt="SAP S/4HANA & Cloud Image"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="Rise with SAP S/4HANA"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />
          <ServicesSectionBox
          sectionTitle="SAP Cloud Products"
          sectionDescription=""
          services={services}
          headingHegihgt={35}
        />
        <CloudServicesStepres {...SteperData} />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP S/4HANA & Cloud Solutions"
          height={460}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Transform Your Business with SAP S/4HANA"
        description="Leverage the power of SAP S/4HANA and cloud solutions with JBS Consulting. Contact us today to drive digital transformation with a future-ready ERP."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapS4HANACloudSolutions;
