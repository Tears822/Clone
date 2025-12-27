import { IntroText } from "@/sections/MainContent/components/IntroText";
import { SidebarCard } from "@/sections/MainContent/components/SidebarCard";

export const ContentSection = () => {
  return (
    <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
      <div className="box-border caret-transparent ml-[-15px] mr-[-15px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <IntroText />
        <SidebarCard />
      </div>
    </div>
  );
};
