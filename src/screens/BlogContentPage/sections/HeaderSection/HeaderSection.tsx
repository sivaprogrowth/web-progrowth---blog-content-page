import { ChevronDownIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../../components/ui/navigation-menu";

export const HeaderSection = (): JSX.Element => {
  const navigationItems = [
    { label: "Home", hasDropdown: false },
    { label: "About", hasDropdown: false },
    { label: "Services", hasDropdown: true },
    { label: "Hire Assistants", hasDropdown: false },
    { label: "Video Services", hasDropdown: false },
    { label: "Blog", hasDropdown: false },
  ];

  return (
    <header className="flex w-full h-[78px] items-center justify-between px-[120px] py-6 bg-white border-b border-solid border-border">
      <img
        className="w-[182px] h-8 object-cover"
        alt="Image"
        src="https://c.animaapp.com/t6RBgRbR/img/image-3@2x.png"
      />

      <NavigationMenu>
        <NavigationMenuList className="flex items-center gap-6">
          {navigationItems.map((item, index) => (
            <NavigationMenuItem key={index}>
              {item.hasDropdown ? (
                <NavigationMenuTrigger className="inline-flex items-center gap-1.5 bg-transparent hover:bg-transparent focus:bg-transparent data-[active]:bg-transparent data-[state=open]:bg-transparent p-0 h-auto [font-family:'Manrope',Helvetica] font-normal text-[#444a46] text-base text-center tracking-[0] leading-[22px] whitespace-nowrap">
                  {item.label}
                  <ChevronDownIcon className="w-[15px] h-[15px]" />
                </NavigationMenuTrigger>
              ) : (
                <div className="inline-flex items-center gap-1.5 cursor-pointer">
                  <div className="w-fit [font-family:'Manrope',Helvetica] font-normal text-[#444a46] text-base text-center tracking-[0] leading-[22px] whitespace-nowrap">
                    {item.label}
                  </div>
                </div>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <Button className="inline-flex items-center gap-[30px] px-6 py-2.5 h-auto bg-[#c5f34b] hover:bg-[#b8e642] rounded-[50px] overflow-hidden">
        <div className="inline-flex flex-col items-center justify-center">
          <div className="inline-flex flex-col items-start">
            <div className="flex flex-col items-start w-full">
              <div className="flex items-center justify-center w-fit [font-family:'Manrope',Helvetica] font-medium text-[#232825] text-sm tracking-[0] leading-[20.8px] whitespace-nowrap">
                Contact us
              </div>
            </div>
          </div>
        </div>
      </Button>
    </header>
  );
};
