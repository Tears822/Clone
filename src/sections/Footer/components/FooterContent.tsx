import { Copyright } from "@/sections/Footer/components/Copyright";
import { FooterLinks } from "@/sections/Footer/components/FooterLinks";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
      <div className="box-border caret-transparent ml-[-15px] mr-[-15px] before:accent-auto before:box-border before:caret-transparent before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <Copyright />
        <FooterLinks />
      </div>
      <p className="text-xs box-border caret-transparent float-right leading-[17.1429px] ml-0 mb-2.5 md:ml-12">
        Concept + Design by{" "}
        <a
          href="https://www.informance-digital.at/"
          className="box-border caret-transparent hover:underline"
        >
          Informance Digital
        </a>
        powered by Informance ONE Portal Server
      </p>
    </div>
  );
};
