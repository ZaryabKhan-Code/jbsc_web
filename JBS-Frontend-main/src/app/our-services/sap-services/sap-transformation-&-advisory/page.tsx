import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import ServicesSectionBox from "@/components/OurServices/common/ServicesSectionBox";
import Head from "next/head";

const SapTransformationAdvisory = () => {
  const KeyThreats = [
    {
      title: "Roadmap Development",
      description:
        "Define a structured SAP transformation strategy aligned with long-term business goals.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-program-advisory/Road-Map-Development.jpg",
    },
    {
      title: "Business Process Optimization",
      description:
        "Redesign key processes to maximize efficiency, reduce costs, and leverage AI-driven automation.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-program-advisory/Perdormance-Tracking.jpg",
    },
    {
      title: "Digital Transformation Planning",
      description:
        "Build a future-proof SAP environment integrating IoT, AI, and cloud technologies.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-program-advisory/Digital-Transformation-Planning.jpg",
    },
    {
      title: "Compliance & Risk Management",
      description:
        "Ensure data governance and security for GDPR, ISO 27001, and industry-specific compliance.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-program-advisory/Complaince-Risk-Managment.jpg",
    },{
      title: "IT & Business Alignment",
      description:
        "Foster seamless collaboration between IT teams and business units for a cohesive transformation journey.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-program-advisory/IT-Business-Alignment.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Business & IT Alignment",
      description:
        "Ensure SAP solutions drive business value rather than just IT upgrades.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/Benefits/Buisness-IT-Alignment.png",
    },
    {
      title: "Improved ROI",
      description:
        "Optimize resources and maximize cost-efficiency across SAP deployments.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/Benefits/Improved-ROI.png",
    },
    {
      title: "Reduced Project Risks",
      description:
        "Minimize implementation failures with rigorous governance and risk management.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/Benefits/Reduced-Project-Risks.png",
    },{
      title: "Cloud & AI Integration",
      description:
        "Enable data-driven automation and intelligent workflows.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/Benefits/Cloud-AI-Integration.png",
    },
    {
      title: "Operational Efficiency",
      description:
        "Achieve faster decision-making and real-time insights.",
      image:
        "/assets/OurServices/Sap-Services/sap-transformation-advisory/Benefits/Operational-Efficiency.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "Governance & Quality Assurance",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/governance-quality-assurance/Independent-SAP-Implementation.png",
          heading: "Independent SAP Implementation Reviews",
          description:
            "Conduct risk assessments and quality assurance audits throughout the SAP lifecycle.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/governance-quality-assurance/Performance-Bench-Marking.png",
          heading: "Performance Benchmarking",
          description:
            "Evaluate SAP systems against industry best practices and performance KPIs.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/governance-quality-assurance/ProjectHealthMonitioring.png",
          heading: "Project Health Monitoring",
          description:
            "Ensure timely execution with milestone tracking and real-time issue resolution.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/governance-quality-assurance/Risk-Complaince-Assesment.png",
          heading: "Risk & Compliance Assessment",
          description:
            "Mitigate potential project delays, cost overruns, and security risks.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/governance-quality-assurance/Vendor-Contract-Management.png",
          heading: "Vendor & Contract Management",
          description:
            "Provide neutral third-party oversight to ensure maximum value from SAP implementation partners.",
        },
      ],
    },
    StepresTwo: {
      title: "SAP Co-Innovation Advisory",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-co-innovation-advisory/AI-Predictive-Analytics.png",
        heading: "AI & Predictive Analytics",
        description:
          "Embed machine learning models to enhance predictive decision-making.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-co-innovation-advisory/Industry-Specific-Solution.png",
        heading: "Industry-Specific Solutions",
        description:
          "Develop bespoke SAP modules tailored for finance, healthcare, manufacturing, and logistics.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-co-innovation-advisory/ChatBot-Based-Analytics.png",
        heading: "Robotic Process Automation",
        description:
          "Automate repetitive workflows for increased operational efficiency.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-co-innovation-advisory/Digital-Twin-Strategy.png",
        heading: "Digital Twin Strategy",
        description:
          "Leverage IoT-enabled digital twins to simulate real-time operational scenarios.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/sap-co-innovation-advisory/SAP-Innovations-Lab.png",
        heading: "SAP Innovation Labs",
        description:
          "Prototype emerging SAP innovations before full-scale implementation.",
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
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/WhyJBSConsulting/SAP-Certified-Experts.png",
          heading: "SAP-Certified Experts",
          description:
            "Specializing in large-scale enterprise SAP adoption strategies.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/WhyJBSConsulting/Innovation-Driven-Approach.png",
          heading: "Innovation-Driven Approach",
          description:
            "Integrating AI, automation, and next-gen digital technologies into SAP frameworks.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/WhyJBSConsulting/Industry-Specific-SAP-Strategy-Development.png",
          heading: "Industry-Specific SAP Strategy Development",
          description:
            "Tailored solutions for manufacturing, financial services, healthcare, and retail.",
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

  const services = [
    {
      title: "Organizational Change Enablement",
      description:
        "Design customized training programs to ensure smooth SAP adoption.",
      icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/business-process-reengineering/Organizational-Change-Enablement.png",
    },
    {
      title: "Business Workflow Optimization",
      description:
        "Redesign existing processes for agility, scalability, and automation.",
      icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/business-process-reengineering/Business-Workflow-Optimization.png",
    },
    {
      title: "User Experience Enhancement",
      description:
        "Implement SAP Fiori-based UX improvements for better adoption rates.",
      icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/business-process-reengineering/User-Experience-Enhancement.png",
    },{
      title: "Employee Training",
      description:
        "Develop SAP training programs for teams at all skill levels.",
      icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/business-process-reengineering/Employee-Training.png",
    },
    {
      title: "Operational Resilience Strategy",
      description:
        "Ensure business continuity during SAP transformation phases.",
      icon: "/assets/OurServices/Sap-Services/sap-transformation-advisory/business-process-reengineering/Operational-Resilience-Strategy.png",
    },
  ];

  return (
    <>
    <Head>
        <title>SAP Transformation & Advisory - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-transformation-&-advisory" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/sap-transformation-advisory/Banner.jpg"
        heading="SAP Transformation & Advisory"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP Transformation & Advisory",
              left: 45,
              heading: "Strategic SAP Transformation for Business Growth",
              description:
                "SAP transformation is more than just a technology upgrade—it's a strategic shift that aligns business operations with cutting-edge AI, automation, and cloud-driven efficiencies. JBS Consulting offers end-to-end transformation advisory services, helping organizations streamline business processes, optimize SAP investments with intelligent digital strategies.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/sap-transformation-advisory/strategic-sap-transformation.png"
            imageAlt="SAP Transformation & Advisory"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="SAP Program Advisory"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />
        <CloudServicesStepres {...SteperData} />
        <ServicesSectionBox
          sectionTitle="Business Process Reengineering (BPR)"
          sectionDescription=""
          services={services}
          headingHegihgt={35}
        />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP Transformation & Advisory"
          height={400}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Accelerate Your SAP Transformation Today"
        description="Optimize your SAP ecosystem with expert advisory services from JBS Consulting. Talk to us today to build a roadmap for success."
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapTransformationAdvisory;
