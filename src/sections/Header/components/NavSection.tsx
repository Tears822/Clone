import { MobileMenuToggle } from "@/sections/Header/components/MobileMenuToggle";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";

export const NavSection = () => {
  return (
    <div className="relative box-border caret-transparent float-left min-h-px w-[16.6667%] pl-[5px] pr-[15px] md:w-[83.3333%]">
      <nav
        role="navigation"
        className="relative box-border caret-transparent min-h-[50px] mt-0 rounded-none md:mt-2 md:rounded-bl md:rounded-br md:rounded-tl md:rounded-tr before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri"
      >
        <div className="box-border caret-transparent float-none mt-[4%] md:float-left md:mt-0 before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
          <MobileMenuToggle />
        </div>
        <DesktopNav />
      </nav>
    </div>
  );
};
