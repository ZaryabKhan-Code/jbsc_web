import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapAnalyticsBusinessIntelligence = () => {
  const KeyThreats = [
    {
      title: "Real-Time Reporting",
      description:
        "Access visual analytics with dynamic BI dashboards.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Analytics-Cloud-Business-Intelligence/reporting.jpg",
    },
    {
      title: "AI-Powered Analytics",
      description:
        "Utilize machine learning models for data forecasting.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Analytics-Cloud-Business-Intelligence/AI.jpg",
    },
    {
      title: "Integration with ERP & CRM Systems",
      description:
        "Ensure seamless data flow between SAP S/4HANA, Ariba, and SuccessFactors.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Analytics-Cloud-Business-Intelligence/Integration.jpg",
    },
    {
      title: "Performance Tracking",
      description:
        "Track business performance metrics in real time.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Analytics-Cloud-Business-Intelligence/tracking.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Data-Driven Decision-Making",
      description:
        "Gain real-time insights for faster, more accurate business strategies.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Benefits/Data-driven.png",
    },
    {
      title: "Predictive Analysis",
      description:
        "Utilize machine learning models for trend forecasting.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Benefits/predictive.png",
    },
    {
      title: "Seamless Data Integration",
      description:
        "Connect SAP and non-SAP systems for a unified data ecosystem.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Benefits/Seamless.png",
    },{
      title: "Improved Business Planning",
      description:
        "Enhance budgeting, risk assessment, and performance monitoring.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Benefits/Improved.png",
    },{
      title: "Enhanced Customer Experience",
      description:
        "Personalize customer interactions with data-driven insights.",
      image:
        "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Benefits/Customer.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "SAP BW/4HANA & Data Warehousing Solutions",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/BW4HANA-Data-Warehousing/high-perfomance.png",
          heading: "High-Performance Data Modeling",
          description:
            "Optimize structured and unstructured data processing.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/BW4HANA-Data-Warehousing/Data-Goverance.png",
          heading: "Data Governance",
          description:
            "Ensure compliance with GDPR, ISO, and SOX regulations.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/BW4HANA-Data-Warehousing/multi-cloud.png",
          heading: "Multi-Cloud Data Strategy",
          description:
            "Enable seamless integration across AWS, Azure, and Google Cloud.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/BW4HANA-Data-Warehousing/Big-data.png",
          heading: "Big Data Processing & Automation",
          description:
            "Process large datasets efficiently using SAP HANA in-memory computing.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/BW4HANA-Data-Warehousing/Iot.png",
          heading: "IoT & Video Analytics",
          description:
            "Utilize sensor-driven and real-time visual analytics.",
        },
      ],
    },
    StepresTwo: {
      title: "AI-Driven Data Analytics & Process Automation",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/AI-Driven-Analytics-Process-Automation/chatbot.png",
        heading: "Chatbots & NLP-Based Analytics",
        description:
          "Automate insights with natural language processing (NLP) and AI chatbots.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/AI-Driven-Analytics-Process-Automation/Risk.png",
        heading: "Anomaly Detection & Risk Management",
        description:
          "Identify irregularities in financial transactions and supply chains.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/AI-Driven-Analytics-Process-Automation/model.png",
        heading: "Industry-Specific Data Models",
        description:
          "Develop custom analytics frameworks for finance, retail, and healthcare.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/AI-Driven-Analytics-Process-Automation/maintance.png",
        heading: "Predictive Maintenance",
        description:
          "Enable data-driven asset management and operational efficiency.",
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
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/WhyJBSConsulting/sap.png",
          heading: "Experts in SAP Analytics Cloud (SAC) & SAP BW/4HANA",
          description:
            "Deep expertise in enterprise-wide BI implementation.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/WhyJBSConsulting/ai.png",
          heading: "AI-Driven Business Intelligence Solutions",
          description:
            "Implement predictive AI models for advanced analytics.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/WhyJBSConsulting/Data-driven.png",
          heading: "Data Governance & Compliance Leadership",
          description:
            "Ensure regulatory compliance with robust data governance frameworks.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/WhyJBSConsulting/Cross.png",
          heading: "Cross-Platform SAP Data Integration",
          description:
            "Enable seamless analytics across SAP, Microsoft Azure, AWS, and Google Cloud.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/WhyJBSConsulting/expert.png",
          heading: "Industry-Specific Expertise",
          description:
            "Proven experience in finance, manufacturing, and e-commerce analytics.",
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
        <title>SAP Analytics & Business Intelligence - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-analytics-&-business-intelligence" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Banner.jpg"
        heading="SAP Analytics & Business Intelligence"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP Analytics & Business Intelligence",
              left: 45,
              heading: "Turn Data into Actionable Insights with SAP Analytics",
              description:
                "SAP Analytics and Business Intelligence (BI) solutions empower businesses with real- time insights, predictive analytics, and AI-driven automation to optimize operations and enhance business performance. JBS Consulting helps organizations leverage SAP Analytics Cloud, SAP BW/4HANA, and AI-powered BI tools to transform raw data into strategic business intelligence.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/Analytics-Business-Intelligence/Turn-Data-into-Actionable-Insights-with-SAP-Analytics.png"
            imageAlt="SAP Analytics & Business Intelligence Image"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="SAP Analytics Cloud (SAC) & Business Intelligence"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />

        <CloudServicesStepres {...SteperData} />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP Analytics & Business Intelligence"
          height={400}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Make Smarter Decisions with SAP Analytics"
        description="Maximize the power of real-time insights and data-driven strategies. Contact JBS Consulting today for a tailored SAP analytics solution."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};export default SapAnalyticsBusinessIntelligence;
