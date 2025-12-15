"use client";
import React, { useState } from "react";
import Image from "next/image";
import parse from "html-react-parser";

// Component for individual partner cards
interface PartnerCardProps {
  logo: string;
  title: string;
  description: string[];
}

const PartnerCard: React.FC<PartnerCardProps> = ({
  logo,
  title,
  description,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-gradient-to-b from-[#4355a1] to-[#1da692] hover:bg-[#4355a1] min-h-[280px] flex flex-col items-start rounded-[50px] py-6 transition relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isHovered ? (
        <div className="flex flex-col space-y-8 w-full justify-center items-center min-h-[280px]">
          <center className=" w-full">
            <Image src={logo} alt="Partner Logo" width={88} height={88} />
          </center>
          <h3 className="text-[22px] font-semibold text-white text-center">
            {title}
          </h3>
        </div>
      ) : (
        <div className="px-6 pt-4 text-[16px] text-white min-h-[280px]">
          {description.map((desc, index) => (
            <div key={index}>{parse(desc)}</div>
          ))}
        </div>
      )}
    </div>
  );
};

// Component for the partner section
interface PartnerSectionProps {
  title?: string;
  partners: {
    logo: string;
    title: string;
    description: string[];
  }[];
}
interface MsDataProps {
  title?: string;
  data?: {
    logo: string;
    title: string;
    description: string[];
  }[];
}

const PartnerSection: React.FC<PartnerSectionProps> = ({ partners, title }) => {
  return (
    <section className="pb-20 md:px-20 bg-gradient-to-b from-[#4355a1] to-[#1da692] ">
      <div className="container mx-auto px-4 py-10">
        <h3 className="text-center text-4xl text-white font-semibold pt-10 pb-4">
          {title ?? "Our Approach: Advisory-Led APEX Development"}
        </h3>
        <p className="text-center text-white pb-10 md:px-10 px-4">We follow a structured methodology to guide enterprises through their Oracle APEX transformation journey, ensuring seamless alignment between business goals, technology, and user experience.</p>
        <div className="grid grid-cols-1 min-h-44 sm:grid-cols-1 lg:grid-cols-2 gap-8">
          {partners.map((partner, index) => (
            <PartnerCard
              key={index}
              logo={partner.logo}
              title={partner.title}
              description={partner.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main page component
const MSCardCardSection: React.FC<MsDataProps> = ({ data, title }) => {
  const partnersData = [
    {
      logo: "/assets/OurServices/Oracle-Services/apex-application/0/Advisory.png",
      title: "Advisory @ PHASE ZERO",
      description: [`
        <h3 class="text-xl font-bold">Laying the Foundation for Success</h3>
        <p class="mt-2">We start with a comprehensive strategy roadmap, ensuring your Oracle APEX journey is aligned with business transformation objectives.</p>
        <ul class="list-disc ml-5 mt-2">
        <li>Align corporate strategy with innovation and digital transformation goals.</li>
        <li>Define the case for change and translate it into tangible outcomes.</li>
        <li>Build PMO governance and quality frameworks to manage project success.</li>
        <li>Conduct structured workshops to gain insights from global SMEs.</li>
        <li>Identify high-impact innovation plays that maximize business value.</li>
        <li>Develop a change management plan to drive adoption and scalability.</li>
        </ul>
      `,],
    },
    {
      logo: "/assets/OurServices/Oracle-Services/apex-application/0/Customer-Focus.png",
      title: "Customer in FOCUS",
      description: [`
        <h3 class="text-xl font-bold">Tailored Solutions for Maximum ROI</h3>
        <p class="mt-2">JBS Consulting delivers a customized APEX adoption roadmap that ensures seamless implementation, rapid application development, and measurable business impact.</p>
        <ul class="list-disc ml-5 mt-2">
        <li>Define change vision and business priorities to shape the transformation.</li>
        <li>Develop low-code application frameworks tailored to your enterprise needs.</li>
        <li>Build PMO governance and quality frameworks to manage project success.</li>
        <li>Build scalable governance models for application lifecycle management.</li>
        <li>Establish a benefits realization tracker for performance monitoring.</li>
        </ul>
      `,]
    }
  ];

  return (
    <div>
      <PartnerSection partners={data ? data : partnersData} title={title} />
    </div>
  );
};

export default MSCardCardSection;
