export const CookieNav = () => {
    return (
      <div className="box-border caret-transparent float-left w-3/12">
        <div className="absolute bg-white box-border caret-transparent h-[60px] top-[-81px] w-full left-0 md:h-20 md:w-[158px]"></div>
        <div className="absolute bg-[url('https://www.symptomsuche.at/sitemedia/logo.svg')] bg-no-repeat bg-contain box-border caret-transparent h-[50px] top-[-55px] w-[140px] bg-center left-2.5 md:top-[-65px]"></div>
        <ul className="box-border caret-transparent w-[400%] pl-0 md:w-full">
          <li className="bg-white bg-no-repeat bg-size-[16px] border-b-stone-300 border-l-neutral-500 border-r-neutral-500 border-t-neutral-500 box-border caret-transparent list-none min-h-[38px] w-full bg-[position:15px_12px] border-b">
            <div className="text-xs box-border caret-transparent h-[38px] w-full">
              <button className="text-stone-500 font-bold bg-transparent caret-transparent h-full w-full pl-[13px] pr-0 py-0">
                Ihre Privatsphäre
              </button>
            </div>
          </li>
          <li className="bg-neutral-200 bg-no-repeat bg-size-[16px] border-b-stone-300 border-l-neutral-500 border-r-neutral-500 border-t-neutral-500 box-border caret-transparent list-none min-h-[38px] w-full bg-[position:15px_12px] border-b">
            <div className="text-xs box-border caret-transparent h-[38px] w-full">
              <button className="text-stone-500 font-bold bg-transparent caret-transparent h-full w-full pl-[13px] pr-0 py-0">
                Notwendige
              </button>
            </div>
          </li>
          <li className="bg-neutral-200 bg-no-repeat bg-size-[16px] border-b-stone-300 border-l-neutral-500 border-r-neutral-500 border-t-neutral-500 box-border caret-transparent list-none min-h-[38px] w-full bg-[position:15px_12px] border-b">
            <div className="text-xs box-border caret-transparent h-[38px] w-full">
              <button className="text-stone-500 font-bold bg-transparent caret-transparent h-full w-full pl-[13px] pr-0 py-0">
                Funktionale Cookies
              </button>
            </div>
          </li>
          <li className="bg-neutral-200 bg-no-repeat bg-size-[16px] border-b-stone-300 border-l-neutral-500 border-r-neutral-500 border-t-neutral-500 box-border caret-transparent list-none min-h-[38px] w-full bg-[position:15px_12px] border-b">
            <div className="text-xs box-border caret-transparent h-[38px] w-full">
              <button className="text-stone-500 font-bold bg-transparent caret-transparent h-full w-full pl-[13px] pr-0 py-0">
                Statistik Cookies
              </button>
            </div>
          </li>
        </ul>
      </div>
    );
  };
  