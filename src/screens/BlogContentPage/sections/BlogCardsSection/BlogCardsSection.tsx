import React from "react";
import { Avatar, AvatarImage } from "../../../../components/ui/avatar";
import { Card, CardContent } from "../../../../components/ui/card";

export const BlogCardsSection = (): JSX.Element => {
  const blogCards = [
    {
      image: "https://c.animaapp.com/t6RBgRbR/img/image@2x.png",
      category: "Design",
      title: "UX review presentations",
      description:
        "How do you create compelling presentations that wow your colleagues and impress your managers?",
      icon: "https://c.animaapp.com/t6RBgRbR/img/icon-wrap.svg",
      avatar: "https://c.animaapp.com/t6RBgRbR/img/avatar.svg",
      author: "Priya Sharma",
      date: "Sept 20, 2025",
    },
    {
      image: "https://c.animaapp.com/t6RBgRbR/img/image-1@2x.png",
      category: "Design",
      title: "UX review presentations",
      description:
        "How do you create compelling presentations that wow your colleagues and impress your managers?",
      icon: "https://c.animaapp.com/t6RBgRbR/img/icon-wrap-1.svg",
      avatar: "https://c.animaapp.com/t6RBgRbR/img/avatar-1.svg",
      author: "Priya Sharma",
      date: "Sept 20, 2025",
    },
    {
      image: "https://c.animaapp.com/t6RBgRbR/img/image-2@2x.png",
      category: "Design",
      title: "UX review presentations",
      description:
        "How do you create compelling presentations that wow your colleagues and impress your managers?",
      icon: "https://c.animaapp.com/t6RBgRbR/img/icon-wrap-2.svg",
      avatar: "https://c.animaapp.com/t6RBgRbR/img/avatar-2.svg",
      author: "Priya Sharma",
      date: "Sept 20, 2025",
    },
  ];

  return (
    <section className="flex flex-col w-full items-start gap-2.5 pt-5 pb-20 px-20 relative bg-white">
      <div className="flex items-center gap-6 relative self-stretch w-full flex-[0_0_auto]">
        {blogCards.map((card, index) => (
          <Card
            key={index}
            className="flex flex-col h-[548px] items-start gap-6 pt-6 pb-8 px-6 relative flex-1 grow bg-white rounded-lg shadow-shadow-lg"
          >
            <CardContent className="p-0 flex flex-col h-full w-full">
              <div
                className="relative self-stretch w-full h-60 rounded-lg bg-cover bg-[50%_50%]"
                style={{ backgroundImage: `url(${card.image})` }}
              />

              <div className="flex flex-col items-start justify-between relative flex-1 self-stretch w-full grow">
                <div className="flex-col gap-3 flex items-start relative self-stretch w-full flex-[0_0_auto]">
                  <div className="relative self-stretch mt-[-1.00px] [font-family:'Manrope',Helvetica] font-normal text-[#444a46] text-base tracking-[0] leading-6">
                    {card.category}
                  </div>

                  <div className="flex-col gap-3 flex items-start relative self-stretch w-full flex-[0_0_auto]">
                    <div className="gap-4 flex items-start relative self-stretch w-full flex-[0_0_auto]">
                      <div className="relative flex-1 mt-[-1.00px] [font-family:'Manrope',Helvetica] font-semibold text-[#0f1728] text-2xl tracking-[0] leading-6">
                        {card.title}
                      </div>

                      <img
                        className="relative flex-[0_0_auto]"
                        alt="Icon wrap"
                        src={card.icon}
                      />
                    </div>

                    <div className="relative self-stretch [font-family:'Manrope',Helvetica] font-normal text-[#69727c] text-base tracking-[0] leading-6">
                      {card.description}
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-3 relative flex-[0_0_auto]">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={card.avatar} alt={card.author} />
                  </Avatar>

                  <div className="inline-flex flex-col items-start relative flex-[0_0_auto]">
                    <div className="relative w-fit mt-[-1.00px] [font-family:'Manrope',Helvetica] font-semibold text-[#232825] text-base tracking-[0] leading-6 whitespace-nowrap">
                      {card.author}
                    </div>

                    <div className="relative w-fit [font-family:'Manrope',Helvetica] font-normal text-[#69727c] text-base tracking-[0] leading-6 whitespace-nowrap">
                      {card.date}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
