import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapSystemsIntegration = () => {
  const KeyThreats = [
    {
      title: "End-to-End ERP Integration",
      description:
        "Connect SAP S/4HANA, ECC, and third-party ERP solutions.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Enterprise-System-Integration/end-to-end.jpg",
    },
    {
      title: "SAP & CRM Integration",
      description:
        "Sync data between SAP CX, Salesforce, and Microsoft Dynamics.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Enterprise-System-Integration/sap-integration.jpg",
    },
    {
      title: "Middleware Integration",
      description:
        "Implement SAP BTP (Business Technology Platform) and SAP PI/PO for seamless communication.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Enterprise-System-Integration/middleware.jpg",
    },
    {
      title: "Omnichannel Data Flow Management",
      description:
        "Unify customer, financial, and supply chain data across systems.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Enterprise-System-Integration/Data-flow.jpg",
    },{
      title: "AI Workflow Automation",
      description:
        "Integrate machine learning models for intelligent process automation.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Enterprise-System-Integration/Ai-workflow.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Business Process Automation",
      description:
        "Improve workflow efficiency with integrated SAP solutions.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Benefits/Business-process.png",
    },
    {
      title: "Scalable & Flexible Connectivity",
      description:
        "Ensure interoperability between cloud, on- premise, and third-party systems.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Benefits/scalable.png",
    },
    {
      title: "Enhanced Data Security & Compliance",
      description:
        "Maintain regulatory compliance and cybersecurity best practices.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Benefits/data-security.png",
    },{
      title: "Data Synchronization",
      description:
        "Eliminate data silos and improve cross-functional collaboration.",
      image:
        "/assets/OurServices/Sap-Services/sap-systems-integration/Benefits/scalable.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "Hybrid & Multi-Cloud SAP Integration",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Hybrid-Multi-Cloud/cloud-to-cloud.png",
          heading: "Cloud-to-Cloud Integration",
          description:
            "Enable SAP workloads on AWS, Azure, and Google Cloud.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Hybrid-Multi-Cloud/platform.png",
          heading: "SAP Cloud Platform Integration Suite",
          description:
            "Manage hybrid data flows efficiently.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Hybrid-Multi-Cloud/migration.png",
          heading: "On-Premise to Cloud Migrations",
          description:
            "Migrate SAP ECC to S/4HANA with cloud- native architecture.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Hybrid-Multi-Cloud/Edge.png",
          heading: "Edge Computing & IoT Integration",
          description:
            "Connect IoT-driven SAP analytics for real-time insights.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Hybrid-Multi-Cloud/api.png",
          heading: "API Gateways & Microservices",
          description:
            "Enhance connectivity with secure API management.",
        },
      ],
    },
    StepresTwo: {
      title: "Cybersecurity & Compliance for SAP",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Cybersecurity-Compliance/frame.png",
        heading: "SAP Security Framework Implementation",
        description:
          "Secure SAP applications with role-based access control (RBAC).",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Cybersecurity-Compliance/identity.png",
        heading: "SAP SSO & Identity Management",
        description:
          "Enable multi-factor authentication (MFA) and zero-trust security.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Cybersecurity-Compliance/Encryption.png",
        heading: "End-to-End Data Encryption & Tokenization",
        description:
          "Protect sensitive data across SAP and third-party platforms.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Cybersecurity-Compliance/gdpr.png",
        heading: "GDPR & Industry-Specific Compliance",
        description:
          "Ensure SAP systems adhere to global security standards.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-systems-integration/Cybersecurity-Compliance/threat-detection.png",
        heading: "Monitoring & Threat Detection",
        description:
          "Leverage AI-driven security analytics.",
      },
    ],
    },
  };
  const LastSteperData = {
    StepresOne: {
      title: "Why JBS Consulting?",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/WhyJBSConsulting/multi-cloud.png",
          heading: "Multi-Cloud SAP Integration",
          description:
            "Proven success in SAP, AWS, Azure, and hybrid integrations.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/WhyJBSConsulting/industry-specific.png",
          heading: "Industry-Specific SAP Solutions",
          description:
            "Tailored integration for finance, healthcare, and manufacturing sectors.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/WhyJBSConsulting/security-and-compliance.png",
          heading: "Security & Compliance Management",
          description:
            "Ensuring GDPR, HIPAA, and ISO 27001 compliance.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-systems-integration/WhyJBSConsulting/integration.png",
          heading: "End-to-End SAP Integration Governance",
          description:
            "Ensuring seamless deployment, monitoring, and optimization.",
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
        <title>SAP Systems Integration - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-systems-integration" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/sap-systems-integration/Banner.jpg"
        heading="SAP Systems Integration"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP Systems Integration",
              left: 45,
              heading: "SAP Integration for a Connected Enterprise",
              description:
                "JBS Consulting specializes in integrating SAP systems with enterprise applications, cloud environments, and third-party solutions. Our expertise ensures interoperability, efficiency, and business continuity.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/sap-systems-integration/SAP-Integration.png"
            imageAlt="SAP Systems Integration"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="Enterprise-Wide SAP System Integration"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />
        <CloudServicesStepres {...SteperData} />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP Systems Integration"
          height={400}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Unify & Optimize Your SAP Ecosystem"
        description="Ensure a seamless and secure SAP integration strategy with JBS Consulting. Get in touch today for expert guidance."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapSystemsIntegration;
