import { ContentSection } from "@/sections/MainContent/components/ContentSection";
import { InfoSection } from "@/sections/MainContent/components/InfoSection";
import { ActionBoxes } from "@/sections/MainContent/components/ActionBoxes";

export const MainContent = () => {
  return (
    <div className="bg-white box-border caret-transparent pt-[30px]">
      <ContentSection />
      <InfoSection />
      <ActionBoxes />
    </div>
  );
};
