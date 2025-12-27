export type CookiePanelContentProps = {
    title: string;
    sectionTitle: string;
    headingText: string;
    descriptionText: string;
    showCheckbox?: boolean;
    showCookiesList?: boolean;
    cookiesDomain?: string;
    cookiesNames?: string;
    containerVariant?: string;
  };
  
  export const CookiePanelContent = (props: CookiePanelContentProps) => {
    return (
      <div
        className={`box-border caret-transparent float-left w-full pt-[10%] pb-[12%] px-[7px] md:w-[67%] md:pt-[2%] md:pb-[1%] md:px-[4%] ${props.containerVariant || ""}`}
      >
        <div className="absolute text-zinc-600 font-bold box-border caret-transparent ml-[5px] mt-[5px] top-[170px] md:text-white md:top-[-55px]">
          {props.title}
        </div>
        <div className="items-center box-border caret-transparent flex justify-between">
          <div className="font-bold box-border caret-transparent ml-[5px] mt-2.5">
            {props.sectionTitle}
          </div>
        </div>
        <div className="text-[13px] box-border caret-transparent max-h-[220px] min-h-[340px] w-full overflow-hidden ml-[5px] mt-[5px] pr-2.5 md:w-[115%] md:overflow-auto">
          <div className="box-border caret-transparent mb-[25px]">
            <div className="text-sm font-bold box-border caret-transparent mt-2.5 mb-[5px]">
              {props.headingText}
            </div>
            <div className="text-neutral-400 box-border caret-transparent mb-[5px]"></div>
            <div className="relative text-cyan-700 text-[15px] font-bold box-border caret-transparent float-right top-[-26px]">
              {props.showCheckbox && (
                <div className="absolute box-border caret-transparent w-[70px] right-0 top-1 md:w-[60px] md:-top-px">
                  <input
                    type="checkbox"
                    className="font-normal bg-transparent box-border caret-transparent mr-2 p-0"
                  />
                  Aktiv
                </div>
              )}
            </div>
            <div className="text-neutral-700 box-border caret-transparent text-justify w-[97%] mb-2.5 md:w-full">
              {props.descriptionText}
            </div>
            {props.showCookiesList && (
              <>
                <div className="text-stone-500 font-bold border-b-stone-300 border-l-stone-500 border-r-stone-500 border-t-stone-500 box-border caret-transparent mb-[5px] border-b">
                  Verwendete Cookies
                </div>
                <div className="box-border caret-transparent">
                  {props.cookiesDomain}
                </div>
                <div className="text-zinc-500 text-[11px] border-b-stone-300 border-l-zinc-500 border-r-zinc-500 border-t-zinc-500 box-border caret-transparent mt-0.5 mb-[5px] border-b">
                  {props.cookiesNames}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  };
  