import { ActionBox } from "@/sections/MainContent/components/ActionBox";

export const ActionBoxes = () => {
  return (
    <div className="bg-zinc-100 box-border caret-transparent pt-[30px]">
      <div className="box-border caret-transparent w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
        <div className="box-border caret-transparent ml-[-15px] mr-[-15px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
          <ActionBox
            iconSrc="https://c.animaapp.com/mjous8k21WFOlV/assets/suche_icon.png"
            iconAlt="Suche_Icon"
            title="Symptomsuche"
            descriptionLines={[
              <>
                <span>
                  <span className="font-times_new_roman">
                    <span className="font-calibri">
                      <span className="text-zinc-500">Die </span>
                    </span>
                  </span>
                </span>
                <span className="text-[14.6667px] leading-[20.9524px]">
                  <span className="leading-[normal]">
                    <span className="text-base text-zinc-500">
                      Datenbank seltene Erkrankungen - 
                    </span>
                  </span>
                </span>
                <span className="text-[14.6667px] leading-[20.9524px]">
                  <span className="leading-[normal]">
                    <span className="text-base text-zinc-500">
                      symptomsuche.at
                    </span>
                  </span>
                </span>
                <span>
                  <span className="font-times_new_roman">
                    <span className="font-calibri">
                      <span className="text-zinc-500">
                        {" "}
                        unterstützt Sie bei der Suche nach Verdachtsdiagnosen.
                      </span>
                    </span>
                  </span>
                </span>
              </>,
            ]}
            linkUrl="/Suche/Suche.html"
            linkText="Zur Suche"
            showLinkIcon={true}
          />
          <ActionBox
            iconSrc="https://c.animaapp.com/mjous8k21WFOlV/assets/login_icon.png"
            iconAlt="Login_Icon"
            title="Login"
            descriptionLines={[
              <span className="text-[14.6667px] box-border caret-transparent leading-[20.9524px]">
                <span className="box-border caret-transparent leading-[normal]">
                  <span className="box-border caret-transparent">
                    <span className="text-base box-border caret-transparent">
                      <span className="text-zinc-500 box-border caret-transparent">
                        Der Login zur Datenbank seltene Erkrankungen -
                        symptomsuche.at kann über Doc Check erfolgen oder es
                        kann ein individuelles Passwort erstellt werden. Alle
                        Leistungen sind kostenfrei.
                      </span>
                    </span>
                  </span>
                </span>
              </span>,
            ]}
            linkUrl="/Login/Login.html"
            linkText="Zum Login"
            showLinkIcon={true}
          />
          <ActionBox
            iconSrc="https://c.animaapp.com/mjous8k21WFOlV/assets/registrieren_icon.png"
            iconAlt="registrieren Icon"
            title="Registrieren"
            descriptionLines={[
              <>
                <span className="font-times_new_roman">
                  <span className="font-calibri">
                    <span className="text-zinc-500">
                      Für niedergelassene Ärzte und Ärztinnen steht die
                      Datenbank seltene Erkrankungen - symptomsuche.at -
                      kostenlos Verfügung.{" "}
                    </span>
                  </span>
                </span>
              </>,
              <>
                <span className="font-times_new_roman">
                  <span className="font-calibri">
                    <span className="text-zinc-500">
                      Hier können Sie sich registrieren:
                    </span>
                  </span>
                </span>
              </>,
            ]}
            linkUrl="/kontakt/registrierung-neueranwender.html?blnRegistration=true"
            linkText="Jetzt registrieren"
            showLinkIcon={false}
          />
        </div>
      </div>
    </div>
  );
};
