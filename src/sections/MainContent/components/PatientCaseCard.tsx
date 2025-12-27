export type PatientCaseCardProps = {
    imageUrl: string;
    imageAlt?: string;
    title: string;
    description: string;
    linkUrl: string;
    linkText: string;
    variant?: string;
  };
  
  export const PatientCaseCard = (props: PatientCaseCardProps) => {
    return (
      <div
        className={`box-border caret-transparent float-left mt-[-60px] w-[96%] border border-neutral-200 mb-2.5 mx-2.5 border-solid md:w-full md:mt-0.5 ${props.variant || ""}`}
      >
        <div className="box-border caret-transparent h-auto max-h-[190px] overflow-hidden md:h-[290px]">
          <img
            alt={props.imageAlt || ""}
            src={props.imageUrl}
            className="box-border caret-transparent h-max max-w-full w-full"
          />
        </div>
        <div className="relative bg-gray-200 box-border caret-transparent hidden h-52 px-[21px] py-3 md:block">
          <div className="text-amber-600 box-border caret-transparent text-center mb-[5px]">
            {props.title}
          </div>
          <div className="box-border caret-transparent text-center">
            <p className="box-border caret-transparent mb-2.5">
              {props.description}{" "}
              <a
                href={props.linkUrl}
                className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
              >
                {props.linkText}
              </a>
            </p>
          </div>
          <div className="box-border caret-transparent"></div>
        </div>
      </div>
    );
  };
  