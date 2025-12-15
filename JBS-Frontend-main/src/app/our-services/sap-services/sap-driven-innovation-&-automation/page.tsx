import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapDrivenInnovationAutomation = () => {
  const KeyThreats = [
    {
      title: "Intelligent SAP Workflow Automation",
      description:
        "Reduce manual data entry with SAP Intelligent RPA bots.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Robotic-Process-Automation/Intelligent-SAP-Workflow-Automation.jpg",
    },
    {
      title: "Automated Finance & HR Processing",
      description:
        "Streamline invoice reconciliation, payroll, and approval workflows.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Robotic-Process-Automation/automated-finance-HR-Processing.jpg",
    },
    {
      title: "AI-Driven Chatbots",
      description:
        "Enable self-service user support with AI-powered SAP assistants.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Robotic-Process-Automation/AI-driven-chat-bots.jpg",
    },
    {
      title: "Procurement Automation",
      description:
        "Automate SAP Ariba procurement cycles to enhance supplier collaboration.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Robotic-Process-Automation/Procurement-Automation.jpg",
    },{
      title: "Error Reduction & Audit Compliance",
      description:
        "Ensure 100% accuracy in financial transactions and regulatory reporting.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Robotic-Process-Automation/Error-Reduction-and-audit.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Faster Business Processes",
      description:
        "Automate manual tasks and repetitive workflows for greater efficiency.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Benefits/Faster-Business-Processes.png",
    },
    {
      title: "Enhanced Accuracy & Compliance",
      description:
        "Reduce human errors in financial reporting and regulatory compliance.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Benefits/Enhanced-Accuracy-Complaince.png",
    },
    {
      title: "Cost Reduction & Workforce Optimization",
      description:
        "Minimize operational costs through intelligent automation.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Benefits/Cost-Reduction-Work-Force-Optimization.png",
    },{
      title: "Digital Transformation",
      description:
        "Seamlessly integrate AI, RPA, and automation into SAP environments.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Benefits/Digital-Transformation.png",
    },
    {
      title: "Real-Time Decision Making",
      description:
        "Use AI-driven insights to make proactive, data- backed decisions.",
      image:
        "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Benefits/Real-Time-Decision-Making.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "AI & Machine Learning for SAP Optimization",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/AI-Machine-Learning/Predicitive-Maintainance.png",
          heading: "Predictive Maintenance & Asset Management",
          description:
            "Use AI-powered analytics to forecast equipment failures.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/AI-Machine-Learning/Automated-Fraud-Detection.png",
          heading: "Automated Fraud Detection",
          description:
            "Identify financial anomalies and security threats using machine learning models.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/AI-Machine-Learning/Personlized-Customer-Experience.png",
          heading: "Personalized Customer Experiences",
          description:
            "Integrate AI with SAP CX for hyper- personalized engagement.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/AI-Machine-Learning/AI-Demand-Forecasting.png",
          heading: "AI-Powered Demand Forecasting",
          description:
            "Optimize supply chain management with real-time demand predictions.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/AI-Machine-Learning/AI-Document-Processing.png",
          heading: "AI Document Processing",
          description:
            "Automate invoice processing, contract management, and compliance reporting.",
        },
      ],
    },
    StepresTwo: {
      title: "Low-Code & No-Code SAP Application Development",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Low-Code-No-Code/SAP-Fiori-Custom-UI.png",
        heading: "SAP Fiori & Custom UI Development",
        description:
          "Enhance user experience with intuitive, mobile-first SAP applications.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Low-Code-No-Code/WorkFlow-Automation-in-SAP.png",
        heading: "Workflow Automation in SAP S/4HANA",
        description:
          "Automate approvals, notifications, and business tasks without coding.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Low-Code-No-Code/Embedded-in-SAP-Work-Flows.png",
        heading: "Embedded AI in SAP Workflows",
        description:
          "Leverage natural language processing (NLP) and cognitive automation.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Low-Code-No-Code/Cross-Platforms-SAP-Automation.png",
        heading: "Cross-Platform SAP Automation",
        description:
          "Integrate SAP with Microsoft Power Automate, UiPath, and AWS Lambda.",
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
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/WhyJBSConsulting/Proven-Expertise.png",
          heading: "Proven Expertise",
          description:
            "Experts in AI-driven SAP enhancements for process optimization.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/WhyJBSConsulting/Work-Flow-Optimization.png",
          heading: "End-to-End SAP Workflow Optimization",
          description:
            "Proven success in automating complex SAP workflows.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-driven-innovation-automation/WhyJBSConsulting/SAP-Automation-Solution.png",
          heading: "Industry-Specific SAP Automation Solutions",
          description:
            "Tailored AI models for manufacturing, healthcare, and banking.",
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
        <title>SAP-Driven Innovation & Automation - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-driven-innovation-&-automation" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Banner.png"
        heading="SAP-Driven Innovation & Automation"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP-Driven Innovation & Automation",
              left: 45,
              heading: "Revolutionize Business Operations with AI & SAP Automation",
              description:
                "JBS Consulting integrates AI, RPA, and SAP-driven automation to eliminate inefficiencies, reduce costs, and optimize end-to-end business processes. By combining SAP Intelligent RPA, AI-driven analytics, and low-code automation, we help enterprises become smarter, faster, and more scalable.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/sap-driven-innovation-automation/Build-a-Resilient-AI-Ecosystem-for-Business-Growth.png"
            imageAlt="SAP-Driven Innovation & Automation"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="Robotic Process Automation"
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
        title="Innovate Your SAP Environment with AI & Automation"
        description="Accelerate efficiency and unlock new capabilities with SAP-driven automation. Reach out to JBS Consulting today!"
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapDrivenInnovationAutomation;
