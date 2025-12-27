export const CookieButtons = () => {
    return (
      <div className="box-border caret-transparent w-[300px] mt-[33px] mx-auto top-0 inset-x-0 md:w-[420px]">
        <div className="box-border caret-transparent pb-2.5">
          <div className="text-sm font-medium bg-orange-500 box-border caret-transparent inline-block h-12 leading-[22px] text-center uppercase w-full rounded-bl rounded-br rounded-tl rounded-tr">
            <button
              title="Akzeptieren"
              className="text-white font-bold bg-transparent caret-transparent h-full w-full rounded-bl rounded-br rounded-tl rounded-tr"
            >
              Akzeptieren
            </button>
          </div>
        </div>
        <div className="box-border caret-transparent pb-2.5">
          <div className="text-sm font-medium bg-orange-500 box-border caret-transparent inline-block h-12 leading-[22px] text-center uppercase w-full rounded-bl rounded-br rounded-tl rounded-tr">
            <button
              title="Cookie-Einstellungen"
              className="text-orange-500 bg-white caret-transparent h-full w-full border border-orange-500 rounded-bl rounded-br rounded-tl rounded-tr border-solid"
            >
              Cookie-Einstellungen
            </button>
          </div>
        </div>
      </div>
    );
  };
  