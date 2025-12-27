export type ActionBoxProps = {
    iconSrc: string;
    iconAlt: string;
    title: string;
    descriptionLines: React.ReactNode[];
    linkUrl: string;
    linkText: string;
    showLinkIcon?: boolean;
  };
  
  export const ActionBox = (props: ActionBoxProps) => {
    return (
      <div className="relative box-border caret-transparent float-none min-h-px w-auto px-[15px] md:float-left md:w-[33.3333%]">
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">
            <div className="box-border caret-transparent">
              <div className="box-border caret-transparent">
                <h3 className="text-amber-600 text-[19.2px] font-medium box-border caret-transparent leading-[21.12px] mt-5">
                  <img
                    alt={props.iconAlt}
                    src={props.iconSrc}
                    title={props.iconAlt}
                    className="box-border caret-transparent max-w-full pr-[15px] py-2.5"
                  />
                  <span className="text-[14.6667px] box-border caret-transparent leading-[16.1333px]">
                    <span className="box-border caret-transparent leading-[normal]">
                      <span className="box-border caret-transparent">
                        <span className="text-[26.6667px] box-border caret-transparent">
                          <span className="text-orange-400 box-border caret-transparent">
                            {props.title}
                          </span>
                        </span>
                      </span>
                    </span>
                  </span>
                </h3>
                {props.descriptionLines.map((line, index) => (
                  <p
                    key={index}
                    className={
                      index === 0
                        ? "box-border caret-transparent clear-both mb-2.5"
                        : "box-border caret-transparent mb-2.5"
                    }
                  >
                    {line}
                  </p>
                ))}
                <p className="box-border caret-transparent mb-2.5">
                  <a
                    href={props.linkUrl}
                    className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
                  >
                    {props.showLinkIcon && (
                      <img
                        alt="link_icon"
                        src="https://c.animaapp.com/mjous8k21WFOlV/assets/link_icon.png"
                        title="link_icon"
                        className="box-border caret-transparent max-w-full pr-[15px] py-2.5"
                      />
                    )}
                    {props.linkText}
                  </a>
                  <br className="box-border caret-transparent" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  