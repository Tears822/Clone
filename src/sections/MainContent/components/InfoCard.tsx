export type InfoCardProps = {
    imageUrl: string;
    imageAlt: string;
    title: string;
    description: React.ReactNode;
    href?: string;
    variant: string;
    showMoreLink?: boolean;
  };
  
  export const InfoCard = (props: InfoCardProps) => {
    const isLinkVariant = props.variant === "link";
    const containerClassName =
      props.variant === "static"
        ? "box-border caret-transparent float-none w-auto border border-neutral-200 m-2.5 border-solid md:float-left md:w-[31.2%] hidden"
        : "box-border caret-transparent float-none w-auto border border-neutral-200 m-2.5 border-solid md:float-left md:w-[31.2%]";
  
    if (!isLinkVariant) {
      return (
        <div className={containerClassName}>
          <div className="box-border caret-transparent h-auto max-h-[190px] overflow-hidden md:h-[290px]">
            <img
              alt={props.imageAlt}
              src={props.imageUrl}
              className="box-border caret-transparent h-max max-w-full w-full"
            />
          </div>
          <div className="relative bg-white box-border caret-transparent hidden h-52 px-[21px] py-3 md:block">
            <div className="text-amber-600 box-border caret-transparent text-center mb-[5px]">
              {props.title}
            </div>
            <div className="text-xs box-border caret-transparent leading-[17.1429px] text-center">
              <p className="box-border caret-transparent mb-2.5">
                {props.description}
              </p>
            </div>
            <div className="box-border caret-transparent"></div>
          </div>
        </div>
      );
    }
  
    return (
      <div className={containerClassName}>
        <a
          href={props.href}
          className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
        >
          <a
            href={props.href}
            className="box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
          >
            <div className="box-border caret-transparent h-auto max-h-[190px] overflow-hidden md:h-[290px]">
              <img
                alt={props.imageAlt}
                src={props.imageUrl}
                className="box-border caret-transparent h-max max-w-full w-full"
              />
            </div>
          </a>
        </a>
        <a
          href={props.href}
          className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
        >
          <a
            href={props.href}
            className="box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
          >
            <div className="relative bg-white box-border caret-transparent hidden h-52 px-[21px] py-3 md:block">
              <a
                href={props.href}
                className="box-border caret-transparent block w-full hover:text-cyan-800 hover:border-cyan-800"
              >
                <div className="box-border caret-transparent text-center mb-[5px]">
                  {props.title}
                </div>
              </a>
              <div className="text-neutral-500 text-xs box-border caret-transparent leading-[17.1429px] text-center">
                <p className="box-border caret-transparent mb-2.5">
                  {props.description}
                </p>
              </div>
              <div className="box-border caret-transparent"></div>
              {props.showMoreLink && (
                <div className="absolute box-border caret-transparent text-center bottom-[15px]">
                  <a
                    href={props.href}
                    className="box-border caret-transparent hidden hover:text-cyan-800 hover:border-cyan-800"
                  >
                    mehr ...
                  </a>
                </div>
              )}
            </div>
          </a>
        </a>
      </div>
    );
  };
  