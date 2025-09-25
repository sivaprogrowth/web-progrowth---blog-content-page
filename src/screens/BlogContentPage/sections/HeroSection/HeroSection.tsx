import React from "react";
import { Separator } from "../../../../components/ui/separator";

export const HeroSection = (): JSX.Element => {
  const tableOfContentsItems = [
    { title: "SEO Marketing", isActive: true },
    { title: "What is SEO marketing", isActive: false },
    { title: "How SEO differs from SEM", isActive: false },
    { title: "Why is SEO marketing important", isActive: false },
    { title: "Types of SEO marketing", isActive: false },
    { title: "SEO Marketing Tactics", isActive: false },
  ];

  const contentSections = [
    {
      title: "What is SEO marketing",
      content:
        "Search engine optimization (SEO) is the practice of optimizing your website to rank higher on search engine results pages (SERPs), ultimately driving more traffic to your site. The goal is to appear on the first page of Google results for keywords that are most relevant to your target audience, using organic techniques such as keyword optimization, quality content creation, link building, and enhancing site performance",
    },
    {
      title: "How SEO differs from SEM",
      content:
        "SEO focuses on organic strategies, such as writing a blog post to answer a query, to improve a website's presence in search results. Meanwhile, search engine marketing (SEM) involves paid marketing tactics like pay-per-click ads. SEO and SEM differ in a few ways, such as: \n\nAllocation of money. SEM requires a budget to purchase ads on search engines, social media, and other channels. While you don't pay to rank on search engines with SEO, you do need to invest in hiring a writer to create content and potentially keyword research tools. \n\nSpeed. SEO takes longer than SEM to show results. When you run an ad, you can see the results immediately. SEO, on the other hand, can take months or years to establish domain authority, start ranking high on SERPs, and drive traffic. \n\nKeyword use. An SEO expert can find relevant keywords and create well-written, informative content that can rank on a search engine. An SEM professional uses keyword research, but they must know how to target the phrases for cost-effective ad spending.",
    },
    {
      title: "Why is SEO marketing important",
      content:
        "Google drives 63.41% of all US internet traffic, and 42% of online shoppers turn to search engines to research products. With search engines helping users discover brands, search is an important part of running a successful website. \n\nIt's also a more cost-efficient way to increase your visibility. While you might hire writers to create and optimize content, you don't have to pay for a better spot on a SERP. Additionally, you can measure your SEO marketing efforts through organic traffic, conversion, and rankings, which can help you gauge the effectiveness of your strategies and give you more insight into your visitors.",
    },
    {
      title: "Types of SEO marketing",
      content:
        "All content and materials on our Website and Services, including but not limited to text, graphics, logos, images, and software, are the property of ProGrowth Services and are protected by intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written consent.",
    },
  ];

  const seoTypes = [
    {
      title: "1. On-page SEO",
      content:
        "On-site SEO, also known as on-page SEO, is the practice of optimizing specific elements within a website to improve its ranking in search engine results pages (SERPs) and attract more organic traffic. Key on-site SEO strategies include creating high-quality, relevant content, optimizing HTML tags like titles and meta descriptions, improving the website's structure with headings and internal links, and ensuring a positive user experience through factors like mobile-friendliness and page speed",
    },
    {
      title: "2. Off-page SEO",
      content:
        "On-site SEO, also known as on-page SEO, is the practice of optimizing specific elements within a website to improve its ranking in search engine results pages (SERPs) and attract more organic traffic. Key on-site SEO strategies include creating high-quality, relevant content, optimizing HTML tags like titles and meta descriptions, improving the website's structure with headings and internal links, and ensuring a positive user experience through factors like mobile-friendliness and page speed",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-20">
          <aside className="flex flex-col gap-4">
            <h2 className="[font-family:'Manrope',Helvetica] font-normal text-[#232825] text-lg tracking-[-0.16px] leading-normal">
              ON THIS PAGE
            </h2>

            <div className="flex gap-4">
              <div className="relative w-0.5">
                <Separator
                  orientation="vertical"
                  className="h-[204px] bg-gray-300"
                />
                <div className="absolute top-0 left-0 w-0.5 h-6 bg-[#232825]" />
              </div>

              <nav className="flex flex-col gap-3 w-[261px]">
                {tableOfContentsItems.map((item, index) => (
                  <a
                    key={index}
                    href={`#${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`[font-family:'Manrope',Helvetica] text-lg tracking-[-0.16px] leading-6 hover:text-[#232825] transition-colors ${
                      item.isActive
                        ? "font-medium text-[#232825]"
                        : "font-normal text-[#69727c]"
                    }`}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          <main className="flex flex-col gap-6 max-w-[800px]">
            <header className="flex flex-col gap-3">
              <h1 className="[font-family:'Manrope',Helvetica] font-semibold text-[#232825] text-[54px] tracking-[-0.90px] leading-[60px] [text-shadow:0px_2px_4px_#de2a4a0d]">
                SEO Marketing
              </h1>
            </header>

            <div className="[font-family:'Manrope',Helvetica] font-normal text-[#444a46] text-base tracking-[-0.30px] leading-normal">
              September 18, 2025 by Raj
            </div>

            <div className="[font-family:'Manrope',Helvetica] font-normal text-[#444a46] text-[22px] tracking-[-0.07px] leading-normal">
              Welcome to ProGrowth Services! We are a B2B marketing agency
              specializing in lead generation, content marketing, and digital
              advertising for technology companies. These Terms of Service
              ("Terms") govern your access to and use of our website (
              <a
                href="https://www.progrowth.services/"
                rel="noopener noreferrer"
                target="_blank"
                className="underline"
              >
                www.progrowth.services
              </a>
              ), products, and services ("Services").
            </div>

            <img
              className="w-full h-[520px] object-cover rounded-lg"
              alt="Rectangle"
              src="https://c.animaapp.com/t6RBgRbR/img/rectangle-1.svg"
            />

            {contentSections.map((section, index) => (
              <article key={index} className="flex flex-col gap-3">
                <h2
                  id={section.title.toLowerCase().replace(/\s+/g, "-")}
                  className="[font-family:'Manrope',Helvetica] font-semibold text-[#232825] text-[32px] tracking-[-0.16px] leading-normal"
                >
                  {section.title}
                </h2>
                <p className="[font-family:'Manrope',Helvetica] font-normal text-[#69727c] text-lg tracking-[-0.16px] leading-6 whitespace-pre-line">
                  {section.content}
                </p>
              </article>
            ))}

            <img
              className="w-full h-[520px] object-cover rounded-lg"
              alt="Rectangle"
              src="https://c.animaapp.com/t6RBgRbR/img/rectangle-2.svg"
            />

            {seoTypes.map((type, index) => (
              <article key={index} className="flex flex-col gap-3">
                <h3 className="[font-family:'Manrope',Helvetica] font-semibold text-[#232825] text-[22px] tracking-[-0.16px] leading-normal">
                  {type.title}
                </h3>
                <p className="[font-family:'Manrope',Helvetica] font-normal text-[#69727c] text-lg tracking-[-0.16px] leading-6">
                  {type.content}
                </p>
              </article>
            ))}

            <article className="flex flex-col gap-3">
              <h2
                id="seo-marketing-tactics"
                className="[font-family:'Manrope',Helvetica] font-semibold text-[#232825] text-[32px] tracking-[-0.16px] leading-normal"
              >
                SEO marketing tactics
              </h2>
              <p className="[font-family:'Manrope',Helvetica] font-normal text-[#69727c] text-lg tracking-[-0.16px] leading-6">
                SEO marketing tactics involve targeting relevant keywords,
                creating high-quality and engaging content, building
                authoritative backlinks, optimizing website structure for user
                experience, and regularly updating old content to maintain
                relevance and rankings. These strategies increase visibility in
                search engines, drive organic traffic, and help businesses grow
                their online presence. Success relies on consistent tracking of
                results and adapting methods based on analytics and competitor
                insights. Effective SEO blends technical improvements with
                audience-focused content to establish credibility and foster
                long-term growth. Organic search optimization is a powerful
                digital marketing tool that works across industries, continually
                evolving with best practices and technology.
              </p>
            </article>
          </main>
        </div>
      </div>
    </section>
  );
};
