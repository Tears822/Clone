export const MobileMenuToggle = () => {
    return (
      <button
        type="button"
        className="relative bg-amber-600 caret-transparent block float-right h-[33px] min-w-5 text-center border border-zinc-300 mr-[15px] my-2 px-2.5 py-[9px] rounded-bl rounded-br rounded-tl rounded-tr border-solid md:hidden hover:bg-amber-800"
      >
        <span className="bg-white box-border caret-transparent block h-0.5 w-[22px] rounded-[1px]"></span>
        <span className="bg-white box-border caret-transparent block h-0.5 w-[22px] mt-1 rounded-[1px]"></span>
        <span className="bg-white box-border caret-transparent block h-0.5 w-[22px] mt-1 rounded-[1px]"></span>
      </button>
    );
  };
  