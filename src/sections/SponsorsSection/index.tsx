import { Schirmherrschaften } from "@/sections/SponsorsSection/components/Schirmherrschaften";
import { Hauptsponsoren } from "@/sections/SponsorsSection/components/Hauptsponsoren";
import { Basissponsoren } from "@/sections/SponsorsSection/components/Basissponsoren";
import { LinksFooter } from "@/sections/SponsorsSection/components/LinksFooter";

export const SponsorsSection = () => {
  return (
    <div className="box-border caret-transparent p-[15px]">
      <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <Schirmherrschaften />
        <hr className="text-zinc-500 border-b-zinc-500 border-l-zinc-500 border-r-zinc-500 border-t-zinc-100 caret-transparent h-0 mx-auto my-5 border-b-0 border-x-0" />
        <Hauptsponsoren />
        <hr className="text-zinc-500 border-b-zinc-500 border-l-zinc-500 border-r-zinc-500 border-t-zinc-100 caret-transparent h-0 mx-auto my-5 border-b-0 border-x-0" />
        <Basissponsoren />
        <hr className="text-zinc-500 border-b-zinc-500 border-l-zinc-500 border-r-zinc-500 border-t-zinc-100 caret-transparent h-0 mx-auto my-5 border-b-0 border-x-0" />
        <LinksFooter />
      </div>
    </div>
  );
};
