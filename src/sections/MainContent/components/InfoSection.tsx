import { InfoCards } from "@/sections/MainContent/components/InfoCards";

export const InfoSection = () => {
  return (
    <div className="relative box-border caret-transparent">
      <div className="absolute bg-no-repeat bg-size-[1200px_1200px] box-border caret-transparent h-full w-full bg-[position:-580px_50%] top-0"></div>
      <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <div className="box-border caret-transparent ml-[-15px] mr-[-15px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
          <h3 className="text-amber-600 text-[25px] font-medium box-border caret-transparent leading-[27.5px] text-center mt-5 mb-2.5">
            Seltene Krankheiten | Informatives | Aktuelles
          </h3>
          <InfoCards />
        </div>
      </div>
      <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <div className="box-border caret-transparent ml-[-15px] mr-[-15px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
          <div className="relative box-border caret-transparent float-none min-h-px w-auto px-[15px] md:float-left md:w-[8.33333%]"></div>
          <div className="relative box-border caret-transparent float-none min-h-px w-auto pl-[15px] pr-[25px] md:float-left md:w-[83.3333%]">
            <p className="text-[13px] box-border caret-transparent leading-[18.5714px] text-right mb-2.5">
              Eine komplette Übersicht finden Sie{" "}
              <a
                href="/Presse/News.html"
                className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
              >
                hier
              </a>
            </p>
          </div>
          <div className="relative box-border caret-transparent float-none min-h-px w-auto px-[15px] md:float-left md:w-[8.33333%]"></div>
        </div>
      </div>
    </div>
  );
};
