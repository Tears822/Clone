import { LogoSection } from "@/sections/Header/components/LogoSection";
import { NavSection } from "@/sections/Header/components/NavSection";

export const HeaderContainer = () => {
  return (
    <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
      <div className="box-border caret-transparent ml-[-15px] mr-[-15px] mt-[11px] md:mt-0 before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <LogoSection />
        <NavSection />
        <div className="relative box-border caret-transparent hidden float-none min-h-px w-auto md:block md:float-left md:w-[16.6667%]">
          <div className="box-border caret-transparent float-right">
            <a
              href="/suche"
              className="text-white text-sm bg-amber-600 box-border caret-transparent inline-block leading-5 text-center text-nowrap align-middle border border-amber-600 mt-2 px-3 py-1.5 border-solid hover:text-amber-600 hover:bg-transparent"
            >
              Login
            </a>
          </div>
          <form
            name="frmLogout"
            className="text-white text-sm bg-amber-600 box-border caret-transparent hidden float-right leading-5 text-center text-nowrap align-middle border border-amber-600 mt-2 px-3 py-1.5 border-solid hover:text-amber-600 hover:bg-transparent"
          >
            <div className="box-border caret-transparent text-nowrap">
              <div className="box-border caret-transparent text-nowrap">
                Logout
              </div>
              <input
                name="requestURI"
                value="/home/home.html"
                type="hidden"
                className="bg-transparent box-border caret-transparent hidden text-start text-nowrap p-0"
              />
            </div>
          </form>
          <div className="relative box-border caret-transparent hidden float-right z-10 mr-[15px] mt-[25px]">
            <a
              href="#"
              className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
            >
              A
            </a>
            <a
              href="#"
              className="text-amber-600 text-xl box-border caret-transparent leading-[28.5714px] hover:text-cyan-800 hover:border-cyan-800"
            >
              A
            </a>
            <a
              href="#"
              className="text-amber-600 text-2xl box-border caret-transparent leading-[34.2857px] hover:text-cyan-800 hover:border-cyan-800"
            >
              A
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
