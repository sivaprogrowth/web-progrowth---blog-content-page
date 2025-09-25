import React from "react";
import { BlogCardsSection } from "./sections/BlogCardsSection/BlogCardsSection";
import { ContentSection } from "./sections/ContentSection/ContentSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { HeroSection } from "./sections/HeroSection/HeroSection";

export const BlogContentPage = (): JSX.Element => {
  return (
    <div
      className="flex flex-col items-start relative w-full"
      data-model-id="2571:2338"
    >
      <HeaderSection />
      <HeroSection />
      <BlogCardsSection />
      <ContentSection />
      <FooterSection />
    </div>
  );
};
