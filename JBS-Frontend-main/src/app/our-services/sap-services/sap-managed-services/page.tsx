import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapManagedServices = () => {
  const KeyThreats = [
    {
      title: "Performance Optimization",
      description:
        "Proactively enhance SAP application performance, database efficiency, and system uptime.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Performance-Optimization.png",
    },
    {
      title: "Custom SLA Support Models",
      description:
        "Choose from flexible SLAs, including L1, L2, and L3 support tiers.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Custom-SLA-Support-Models.png",
    },
    {
      title: "Patch Management & Upgrades",
      description:
        "Ensure your SAP ecosystem remains secure and up-to-date with regular patching.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Patch-Management-Upgrades.png",
    },
    {
      title: "Business Continuity",
      description:
        "Implement failover strategies for seamless business operations.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Business-Conituity.png",
    },{
      title: "Dedicated SAP Consultants",
      description:
        "Access certified SAP specialists for short-term or long-term projects in finance, logistics, supply chain, HR, and CRM.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Dedicated-SAP-Consultants.png",
    },
    {
      title: "SAP Security Consultants",
      description:
        "Strengthen SAP infrastructure security and system administration.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/SAP-security-Consultants.png",
    },
    {
      title: "Cross-Platform Experts",
      description:
        "Ensure smooth SAP-to-ERP, cloud, and third-party integrations.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Cross-Platforms-Experts.png",
    },{
      title: "Hybrid & Remote Teams",
      description:
        "Scale IT teams with remote or hybrid working models.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Managed-Support-SLA-Management/Hybrid-&-Remote-Teams.png",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Uninterrupted Operations",
      description:
        "Ensure zero downtime with proactive monitoring and quick issue resolution.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Benefits/Uninterrupted-Operations.png",
    },
    {
      title: "Reduced IT Costs",
      description:
        "Lower operational expenses with flexible SAP outsourcing models.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Benefits/Reduced-IT-Costs.png",
    },
    {
      title: "Access to Specialized Talent",
      description:
        "Engage certified SAP experts without long-term hiring commitments.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Benefits/Access-to-Specialized-Talent.png",
    },{
      title: "Optimized Performance",
      description:
        "Improve speed, security, and efficiency across SAP applications.",
      image:
        "/assets/OurServices/Sap-Services/sap-managed-services/Benefits/Optimized-Performance.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "SAP System Monitoring & Performance Optimization",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/System-Monitoring-Performance/Real-Time-Health-Monitoring.png",
          heading: "Real-Time Health Monitoring",
          description:
            "Track key SAP performance metrics to prevent downtime.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/System-Monitoring-Performance/Database-Performance-Tuning.png",
          heading: "Database Performance Tuning",
          description:
            "Optimize HANA, Oracle, and SQL databases for faster transactions.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/System-Monitoring-Performance/Custom-Dashborads-&-Reports.png",
          heading: "Custom Dashboards & Reports",
          description:
            "Gain visibility into SAP usage, security threats, and operational efficiency",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/System-Monitoring-Performance/Predicitive-Maintainance.png",
          heading: "Predictive Maintenance",
          description:
            "Prevent failures with machine learning-based SAP anomaly detection.",
        },
      ],
    },
    StepresTwo: {
      title: "SAP Helpdesk & End-User Training",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/sap-managed-services/Helpdesk-End-User-Training/Functional-User-Support.png",
        heading: "Functional User Support",
        description:
          "Provide quick resolutions for SAP FI, MM, SD, PP, and HR module users.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-managed-services/Helpdesk-End-User-Training/SAP-S4Hana-Training.png",
        heading: "SAP S/4HANA End-User Training",
        description:
          "Train employees on new SAP modules, workflows, and automation.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-managed-services/Helpdesk-End-User-Training/SAP-UI-UX-Optimization-Support.png",
        heading: "SAP UI/UX Optimization Support",
        description:
          "Improve SAP adoption with Fiori-based user experience enhancements",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-managed-services/Helpdesk-End-User-Training/Lerning-SAP-Certification.png",
        heading: "Learning & SAP Certifications",
        description:
          "Enable upskilling and certifications for SAP teams.",
      },],
    },
  };
  const LastSteperData = {
    StepresOne: {
      title: "Why JBS Consulting?",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/WhyJBSConsulting/Trusted-SAP-Partner.png",
          heading: "Trusted SAP Partner",
          description:
            "JBS and SAP collaborate with customers worldwide, going beyond technical migration to drive intelligent business processes and enable innovative business models through the RISE with SAP initiative.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/WhyJBSConsulting/Advisory-Lead-Approach.png",
          heading: "Advisory-Led Approach",
          description:
            "Our SAP strategy prioritizes user experience while leveraging AI, embedded analytics, DevOps, cloud architecture, APIs, and microservices to optimize SAP environments.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/WhyJBSConsulting/AI-Powered-Modernization.png",
          heading: "AI-Powered Modernization",
          description:
            "With years of SAP expertise, we are geared up to modernize the SAP landscape with AI, enabling automation, predictive insights, and intelligent decision-making.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/WhyJBSConsulting/Industry-Specific-Expertise.png",
          heading: "Industry-Specific Expertise",
          description:
            "We bring deep expertise across various industry verticals, delivering tailored SAP solutions that enhance operational efficiency and business agility.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-managed-services/WhyJBSConsulting/Strategic-SAP-Partnership.png",
          heading: "Strategic SAP Partnership",
          description:
            "JBS and SAP team with customers to reimagine operations, unlock business value, and ensure a competitive edge in a rapidly evolving digital landscape.",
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
        <title>SAP Managed Services - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-managed-services" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/sap-managed-services/banner.png"
        heading="SAP Managed Services"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP Managed Services",
              left: 45,
              heading: "SAP Operations with Expert Support & Staffing",
              description:
                "JBS Consulting provides end-to-end SAP support and resource augmentation to ensure your SAP applications, infrastructure, and business processes run seamlessly and securely. Whether you need 24/7 support, SLA-driven managed services, or expert SAP consultants, we deliver cost-effective and scalable solutions tailored to your needs.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/sap-managed-services/Build-a-Resilient-AI-Ecosystem.png"
            imageAlt="SAP Managed Services Image"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="SAP Managed Support & SLA Management"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />
        <CloudServicesStepres {...SteperData} />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP S/4HANA & Cloud Solutions"
          height={400}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Enjoy Uninterrupted SAP Operations"
        description="Get on-demand SAP support and expert staffing to keep your business running smoothly. Contact JBS Consulting today!"
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapManagedServices;
