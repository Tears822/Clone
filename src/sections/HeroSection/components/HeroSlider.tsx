import { HeroContent } from "@/sections/HeroSection/components/HeroContent";

export const HeroSlider = () => {
  return (
    <div className="relative bg-neutral-200 box-border caret-transparent table h-[450px] w-full mt-[25px] md:h-[580px] md:mt-0">
      <div className="relative box-border caret-transparent table-cell h-full text-center align-bottom w-full">
        <div className="relative box-border caret-transparent min-h-[60px] w-full overflow-hidden top-0 md:w-auto">
          <div className="relative box-border caret-transparent min-h-[60px] w-full overflow-hidden top-0 md:w-auto">
            <div className="relative box-border caret-transparent w-full overflow-hidden top-0 md:w-auto md:overflow-visible">
              <img
                src="https://c.animaapp.com/mjous8k21WFOlV/assets/Greata_Header_03.png"
                alt="null"
                className="relative box-border caret-transparent block max-w-none w-[220%] md:inline md:max-w-full md:w-full"
              />
            </div>
          </div>
        </div>
        <HeroContent />
      </div>
    </div>
  );
};
