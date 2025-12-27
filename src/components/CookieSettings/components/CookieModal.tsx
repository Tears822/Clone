import { CookieNav } from "@/components/CookieSettings/components/CookieNav";
import { CookiePanel } from "@/components/CookieSettings/components/CookiePanel";
import { CookieActions } from "@/components/CookieSettings/components/CookieActions";

export const CookieModal = () => {
  return (
    <div className="fixed items-center bg-black/80 bottom-[-145px] box-border caret-transparent flex h-full min-h-[82px] w-full z-[2147483644] overflow-auto top-0">
      <div className="relative bg-white box-border caret-transparent h-[800px] w-full border border-zinc-700 mt-0 mb-auto mx-auto rounded-bl rounded-br rounded-tl rounded-tr border-solid md:h-auto md:w-[645px] md:mt-auto">
        <div className="box-border caret-transparent">
          <div className="fixed bg-neutral-900/70 box-border caret-transparent hidden h-full leading-[17px] text-left w-full z-[2147483645] left-0 top-0 font-arial"></div>
          <div className="box-border caret-transparent leading-[17px] text-left font-arial">
            <div className="bg-white box-border caret-transparent h-[60px] w-full md:h-20"></div>
            <div className="relative bg-white border-b-neutral-500 border-l-neutral-500 border-r-neutral-500 border-t-neutral-500 box-border caret-transparent w-full border-t-0 md:border-t-orange-500 md:border-t">
              <CookieNav />
              <CookiePanel />
              <div className="box-border caret-transparent clear-both h-[60px]"></div>
              <CookieActions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
