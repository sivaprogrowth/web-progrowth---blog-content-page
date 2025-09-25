import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";

export const ContentSection = (): JSX.Element => {
  return (
    <section className="flex w-full items-start justify-between pt-20 pb-[60px] px-20 relative bg-[#131313]">
      <div className="flex flex-col items-start justify-center gap-10 relative">
        <div className="flex flex-col items-start gap-4 relative">
          <h1 className="relative w-fit [font-family:'Manrope',Helvetica] font-medium text-[50px] tracking-[-0.89px] leading-[normal]">
            <span className="text-white tracking-[-0.44px]">ROI Secured </span>
            <span className="text-[#c5f34b] tracking-[-0.44px]">
              SEO Guarantee
            </span>
          </h1>

          <p className="relative flex items-center justify-center self-stretch [font-family:'Manrope',Helvetica] font-normal text-white text-lg tracking-[-0.30px] leading-[normal]">
            We guarantee that our AI Assisted SEO services will generate a
            positive return on investment (ROI) for your business within 12
            months.
            <br />
            <br />
            To know more contact us ..
          </p>
        </div>

        <Button className="h-[60px] bg-[#c5f34b] hover:bg-[#b8e642] flex items-center gap-[30px] pl-[26px] pr-3 pt-[9px] pb-[11px] rounded-[50px] text-[#232825] [font-family:'Manrope',Helvetica] font-medium text-base tracking-[0] leading-[20.8px]">
          Get FREE SEO Trial
          <ArrowRightIcon className="w-10 h-10" />
        </Button>
      </div>

      <img
        className="relative w-[512.18px] h-[335.65px]"
        alt="Image"
        src="https://c.animaapp.com/t6RBgRbR/img/image-4.svg"
      />
    </section>
  );
};
