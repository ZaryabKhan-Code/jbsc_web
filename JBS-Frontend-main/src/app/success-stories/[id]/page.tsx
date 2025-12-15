"use client";
import React, { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { useParams } from "next/navigation";
// import Link from "next/link";
import HeroSection from "@/components/OurServices/common/HeroSection";
import { AiFillTags } from "react-icons/ai";
import { FaRegClock } from "react-icons/fa6";
import Image from "next/image";
import { CaseStudy } from "@/components/types";
import LeadForm from "@/components/CaseStudies/FormSuccessStory";
import Head from "next/head";


const CaseStudyDetailsPage = () => {
  const { id } = useParams() as { id: string };

  const [casestudy, setCaseStudy] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
 const urlLink = "https://api.jbsconsulting.co";

  // Fetch single CaseStudy and recent CaseStudy
  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        const categoryId = "679ccf07953e85ba33101fe5";

        const response = await fetch(
          `${urlLink}/post/list?perpage=20&page=1&filters=category_id:${categoryId}&reference=post_categories&reference_id=category_id`,
          {
            headers: {
              "x-access-token": "Xc12IsT9hevD8Pqq4kQbFiWMcOX9QMDHdKbb6DKRzWw",
            },
          }
        );

        if (response.status === 200) {
          const data = await response.json();

          // Find the casestudy matching the id
          const foundCaseStudy = data.find((casestudy: CaseStudy) => casestudy._id === id);
          if (foundCaseStudy) setCaseStudy(foundCaseStudy);
          else setError("CaseStudy not found.");

          // Get the 5 most recent casestudys
          //setRecentCaseStudy(data.slice(0, 5));
        } else {
          setError(`Failed to fetch casestudys. Status code: ${response.status}`);
        }
        setLoading(false);
      } catch (err) {
        setError(`Failed to fetch casestudy details. ${err}`);
        setLoading(false);
      }
    };

    fetchCaseStudy();
  }, [id]);

  // Sanitize the description
  const sanitizedDescription = (description: string) => {
    return DOMPurify.sanitize(description, {
      ALLOWED_TAGS: [
        "b",
        "i",
        "em",
        "strong",
        "a",
        "ul",
        "ol",
        "li",
        "p",
        "br",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "img",
      ],
      ALLOWED_ATTR: ["href", "target", "src", "alt", "title", "style", "class"],
    });
  };


   if (loading) return <div>Loading...</div>;
   if (error) return <div>{error}</div>;
   if (!casestudy) return <div>CaseStudy not found</div>;


  return (
    <>
        <Head>
        <title>JBS Consulting - Success Stories</title>
        <meta name="description" content="JBS Consulting helps companies grow with data-driven strategy, operations improvement, and marketing solutions." />
        <meta name="keywords" content="jbs live, jbs software, jbs trainee program, jaffer business systems, Jaffer, jbs consulting, jbs custom software solutions, business consulting, strategy, marketing, advisory, Pakistan, consulting, cloud provider" />
      <meta name="robots" content="noindex" />
    </Head>
    
      <HeroSection
        backgroundImage="/assets/case-studies-bg.avif"
        heading="Success Stories"
        isRounded={true}
      />

      <section className="py-20 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
        <div className="flex flex-col md:flex-row">
          {/* Left Column - Case Study Content */}
          <div className="w-full md:w-[70%] pb-10 px-3 md:pb-20">
        <div className="">
          {/* CaseStudy Content */}
          <div className="md:col-span-2">
            <Image
              src={`${urlLink}/${casestudy.image}`}
              alt={casestudy.title}
              className="w-full h-auto mb-4"
              layout="responsive"
              width={100}
              height={100}
            />
            <div className="flex items-center gap-4">
              <div className="flex items-center text-gray-500 font-semibold text-base">
                <AiFillTags size={20} />
                <span>{casestudy.post_categories.name}</span>
              </div>
              <div className="flex items-center text-gray-500 font-semibold gap-1 text-base">
                <FaRegClock size={15} />
                <span className="mt-1">
                  {new Date(casestudy.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
            <h1 className="text-2xl mt-4 font-bold text-gray-800">
              {casestudy.title}
            </h1>
            <a
              className="DownloadPDFButton"
              href={`${urlLink}/${casestudy.pdf}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download PDF
            </a>


            {/* Render the sanitized description */} 
            <div
              className="desBody mt-4"
              dangerouslySetInnerHTML={{
                __html: sanitizedDescription(casestudy.description ?? "Unknown Category"),
              }}
            />
            <div
              className="desBody mt-4 py-8 px-4 bg-slate-100"
              dangerouslySetInnerHTML={{
                __html: sanitizedDescription(casestudy.description_02 ?? ""),
              }}
            />
            <div
              className="desBody mt-4"
              dangerouslySetInnerHTML={{
                __html: sanitizedDescription(casestudy.description_03 ?? ""),
              }}
            />
          </div>
        </div>
      </div>

          {/* Right Column - Form */}
          <div
            className="w-full md:w-[30%] md:ml-4 max-h-[600px] h-[100%] bg-gray-50 p-6 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Get Full Success Story</h3>
            <div>
            <LeadForm pdfUrl={`${urlLink}/${casestudy.pdf}`} />
          </div>
          </div>
        </div>
      </section>

      
    </>
  );
};

export default CaseStudyDetailsPage;
