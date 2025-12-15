import Link from "next/link";

interface LastSectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const LastSectionGlobal: React.FC<LastSectionProps> = ({ title, description, buttonText, buttonLink }) => {
  return (
    <section className="bg-gradient-to-b from-[#d2d2d2] to-[#fff] md:px-8 lg:px-16 xl:px-32 2xl:px-64 mt-12 p-8 md:p-16">
      <div className="mx-auto">
        {/* Heading and Paragraph */}
        <div className="text-center">
          <h3 className="text-3xl 2xl:text-4xl font-semibold text-center mb-6">
            {title}
          </h3>
          <p className="text-[14px] 2xl:text-[17px] mb-10">
            {description}
          </p>
          <Link
            href={buttonLink}
            className="bg-gradient-to-r from-[#1da692] to-[#4355a1] text-white px-4 py-4 rounded-tl-2xl rounded-br-2xl shadow-md text-[14px] 2xl:text-[17px] font-semibold"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LastSectionGlobal;
