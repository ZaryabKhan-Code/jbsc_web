import CloudServicesStepres from "@/components/OurServices/common/CloudServicesStepres";
import HeroSection from "@/components/OurServices/common/HeroSection";
import IntroSection from "@/components/OurServices/common/IntroSection";
import CloudSecurityKeyThreats from "@/components/OurServices/common/Types";
import SectionBoxZigZagSlide from "@/components/OurServices/common/ServicesGridBoxZigZag";
import LastSectionGlobal from "@/components/OurServices/common/LastSectionGlobal";
import Head from "next/head";

const SapProgramGovernanceDeliveryExcellence = () => {
  const KeyThreats = [
    {
      title: "Enterprise-Wide SAP Rollout Governance",
      description:
        "Ensure alignment between business objectives and SAP implementation roadmaps.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/full-lifecycle-sap/Enterprise-Wide-SAP-Rollout-Governance.jpg",
    },
    {
      title: "Hybrid SAP Project Execution",
      description:
        "Implement hybrid project management methodologies to match business needs.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/full-lifecycle-sap/Hybrid-SAP-Project-Execution.jpg",
    },
    {
      title: "Health & Risk Monitoring",
      description:
        "Leverage predictive analytics to identify risks and mitigate project delays.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/full-lifecycle-sap/Health-and-Risk-Monitoring.jpg",
    },
    {
      title: "Cost Optimization",
      description:
        "Improve budget control and resource allocation across SAP deployments.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/full-lifecycle-sap/Cost-Optimization.jpg",
    },
  ];
  const SectionBoxZigZagSlideType = [
    {
      title: "Minimized SAP Implementation Risks",
      description:
        "Ensure on-time, on-budget, and high- quality project execution.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/Benefits/Minimized-SAP-Implementation-Risks.png",
    },
    {
      title: "Stronger Compliance & Data Security",
      description:
        "Achieve SAP regulatory and security best practices.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/Benefits/Stronger-Complaince-Data-Security.png",
    },
    {
      title: "Optimized Project Costs",
      description:
        "Reduce unplanned expenditures with proactive governance.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/Benefits/Optimized-Project-Cost.png",
    },{
      title: "Multi-Vendor Collaboration",
      description:
        "Enable efficient vendor and third-party integrations.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/Benefits/Multi-Vendor-Collabration.png",
    },
    {
      title: "Accelerated Deployment",
      description:
        "Execute SAP rollouts 30% faster with structured methodologies.",
      image:
        "/assets/OurServices/Sap-Services/sap-program-governance-delivery/Benefits/Accelerated-Deployment.png",
    },
    
  ];
  const SteperData = {
    StepresOne: {
      title: "Risk & Compliance Management",
      descr: "",
      box: "3",
      items: [
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/risk-compliance-management/Regulatory-security-Complaince.png",
          heading: "Regulatory & Security Compliance",
          description:
            "Ensure adherence to GDPR, ISO 27001, and local data regulations.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/risk-compliance-management/AI-Driven-Risk-Management.png",
          heading: "AI-Driven Risk Management",
          description:
            "Use machine learning models to detect compliance gaps and security threats.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/risk-compliance-management/Third-Party-Risk-Mitigation.png",
          heading: "Third-Party Risk Mitigation",
          description:
            "Manage vendor contracts and third-party dependencies for SAP implementations.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/risk-compliance-management/Business-Continuity-Planning.png",
          heading: "Business Continuity Planning",
          description:
            "Develop fail-safe SAP infrastructure strategies.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/risk-compliance-management/Performance-System-Testing.png",
          heading: "Performance & System Testing",
          description:
            "Execute stress testing, load balancing, and cybersecurity audits.",
        },
      ],
    },
    StepresTwo: {
      title: "SAP Implementation Rescue & Turnaround Strategy",
      descr: "",
      box: "4",
      items: [{
        icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/sap-implementation-rescue-turnaround/Project-Audits.png",
        heading: "Project Audits",
        description:
          "Conduct root cause analysis of failed or delayed SAP deployments.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/sap-implementation-rescue-turnaround/Rapid-Strategy-Deplyment.png",
        heading: "Rapid Strategy Deployment",
        description:
          "Re-align projects with optimized implementation roadmaps.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/sap-implementation-rescue-turnaround/Cost-Resource-Rebalancing.png",
        heading: "Cost & Resource Rebalancing",
        description:
          "Reduce project overruns and reallocate SAP investments efficiently.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/sap-implementation-rescue-turnaround/Rengeenering-SAP-WorkFlows.png",
        heading: "Reengineering SAP Workflows",
        description:
          "Improve business process automation with AI-powered solutions.",
      },
      {
        icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/sap-implementation-rescue-turnaround/Go-Live-Optimization-Support.png",
        heading: "Go-Live Optimization & Support",
        description:
          "Provide stabilization, hypercare, and continuous improvement plans.",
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
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/WhyJBSConsulting/Big-4-Level-SAP-Program-Governance.png",
          heading: "Big 4-Level SAP Program Governance Frameworks",
          description:
            "Big 4-inspired governance frameworks for enterprise-wide SAP transformations.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/WhyJBSConsulting/Proven-Expertise.png",
          heading: "Proven Expertise",
          description:
            "Proven ability to rescue complex SAP projects and ensure business continuity.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/WhyJBSConsulting/End-to-End-Program-Oversight.png",
          heading: "End-to-End Program Oversight",
          description:
            "Comprehensive support from pre- implementation to post-go-live stabilization.",
        },
        {
          icon: "/assets/OurServices/Sap-Services/sap-program-governance-delivery/WhyJBSConsulting/Proven-Track.png",
          heading: "Proven Track",
          description:
            "Successfully managed complex SAP transformations across industries.",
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
        <title>SAP Program Governance & Delivery Excellence - JBS Consulting</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <link rel="canonical" href="https://jbsconsulting.co/our-services/sap-services/sap-program-governance-&-delivery-excellence" />
    </Head>
      {/* <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16"></div> */}

      <HeroSection
        backgroundImage="/assets/OurServices/Sap-Services/sap-program-governance-delivery/Banner.png"
        heading="SAP Program Governance & Delivery Excellence"
        isRounded={true}
      />
      <div>
        <div className="md:px-4 lg:px-4 xl:px-8 2xl:px-16">
          <IntroSection
            text={{
              title: "SAP Program Governance & Delivery Excellence",
              left: 45,
              heading: "Ensuring SAP Implementations with Structured Governance",
              description:
                "A well-governed SAP program is the foundation of a successful digital transformation. JBS Consulting ensures structured governance, risk management, and quality assurance across all phases of SAP implementations. With industry-leading frameworks, AI-driven insights, and best-in-class program execution, we reduce risks, optimize costs, and accelerate SAP deployments.",
            }}
            imageSrc="/assets/OurServices/Sap-Services/sap-program-governance-delivery/ensuring-sap-implementations.png"
            imageAlt="SAP Program Governance & Delivery Excellence"
          />
          <CloudSecurityKeyThreats
            types={KeyThreats}
            sectionTitle="Full Lifecycle SAP Program Management"
            sectionDescription=""
            height={420}
            headingHegihgt={55}
          />
        <CloudServicesStepres {...SteperData} />
        </div>   
        <SectionBoxZigZagSlide
          types={SectionBoxZigZagSlideType}
          sectionTitle="Benefits of SAP Program Governance & Delivery Excellence"
          height={400}
          headingHegihgt={50}
        />

        <div className="py-10">
          <CloudServicesStepres {...LastSteperData} />
        </div>
      </div>
      <LastSectionGlobal
        title="Achieve SAP Excellence"
        description="Ensure the success of your SAP implementation with expert program governance. Contact JBS Consulting today!"
        buttonText="Get Connected"
        buttonLink="/contact-us"
      />
    </>
  );
};
export default SapProgramGovernanceDeliveryExcellence;
