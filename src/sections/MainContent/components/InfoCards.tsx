import { InfoCard } from "@/sections/MainContent/components/InfoCard";

export const InfoCards = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent float-none min-h-px w-auto px-[15px] md:float-left md:w-full">
        <div className="box-border caret-transparent">
          <InfoCard
            imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_case_report_warm_grey_1123[23].jpg"
            imageAlt=""
            title="Patientenfall"
            description={
              <>
                Um Ihnen einen Einblick in die&nbsp; Möglichkeiten der
                Behandlung von seltenen Erkrankungen zu geben, findet sich hier
                ein Patientenfall, der eine seltene Erkrankung behandelt. Es ist
                ein Beispiel aus der Praxis. Um zu dem Patientenfall zu
                gelangen, klicken Sie bitte{" "}
                <a
                  href="/suche"
                  className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
                >
                  hier.{" "}
                </a>
              </>
            }
            variant="static"
          />
          <InfoCard
            imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_case_report_warm_grey_1123[23].jpg"
            imageAlt=""
            title="Patientenfall"
            description={
              <>
                Um Ihnen einen Einblick in die&nbsp; Möglichkeiten der
                Behandlung von seltenen Erkrankungen zu geben, findet sich hier
                ein Patientenfall, der eine seltene Erkrankung behandelt. Es ist
                ein Beispiel aus der Praxis. Um zu dem Patientenfall zu
                gelangen, klicken Sie bitte{" "}
                <a
                  href="https://phc.swisshealthweb.ch/de/article/doi/phc-d.2023.1282973107/"
                  className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
                >
                  hier.&nbsp;
                </a>
              </>
            }
            variant="static"
          />
          <InfoCard
            imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_neues_Farbkonzept_warm_grey1.jpg"
            imageAlt="null"
            title="Hilfe durch frühe Diagnose!"
            description={
              <span className="text-[14.6667px] box-border caret-transparent leading-[20.9524px]">
                <span className="box-border caret-transparent leading-[normal]">
                  <span className="box-border caret-transparent">
                    <span className="text-base box-border caret-transparent">
                      <span className="text-zinc-500 box-border caret-transparent">
                        Um die Versorgung betroffener Personen von seltenen
                        Erkrankungen nachhaltig zu verbessern, müssen Wege
                        gefunden werden, die Erkrankungen früher zu er­kennen
                        und früher zu diagnostizieren.
                      </span>
                    </span>
                  </span>
                </span>
              </span>
            }
            href="/Presse/Newsdetail.html?newsID=%7BF0B56E10-329A-11ED-8699-309C23AC5997%7D"
            variant="link"
            showMoreLink={true}
          />
          <InfoCard
            imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_neues_Farbkonzept_warm_grey2.jpg"
            imageAlt="null"
            title="Jetzt noch einfacherer Zugriff auf die Symptomsuche.at"
            description={
              <>
                <span className="text-[14.6667px] leading-[20.9524px]">
                  <span className="leading-[normal]">
                    <span>
                      <span className="text-base">
                        <span className="text-zinc-500">
                          Mit der Funktion &quot;Eingeloggt bleiben&quot; ist
                          das
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
                <span className="text-[14.6667px] leading-[20.9524px]">
                  <span className="leading-[normal]">
                    <span>
                      <span className="text-base">
                        <span className="text-zinc-500">
                          &nbsp;Nutzen des Tools, um nach Symptomen seltener
                          Erkrankungen zu suchen, noch benutzerfreundlicher. Wie
                          Sie diese Funktion nutzen können, lesen Sie hier.
                        </span>
                      </span>
                    </span>
                  </span>
                </span>
              </>
            }
            href="/Presse/Newsdetail.html?newsID=%7B70C264F6-63E1-11EC-8FF2-309C23AC5997%7D"
            variant="link"
            showMoreLink={true}
          />
          <InfoCard
            imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_neues_Farbkonzept_warm_grey3.jpg"
            imageAlt="null"
            title="Zentren für Seltene Krankheiten in Österreich"
            description={
              <>
                <span className="text-base box-border caret-transparent leading-[22.8571px]">
                  <span className="box-border caret-transparent leading-[17.12px]">
                    <span className="box-border caret-transparent">
                      <span className="text-zinc-500 box-border caret-transparent">
                        Es gibt 6.000 – 8.000 verschiedene Seltene Krankheiten.
                        Etwa 6 bis 8 Prozent der Bevölkerung sind an einem
                        seltenen Leiden erkrankt.
                      </span>
                    </span>
                  </span>
                </span>
                <p> </p>
              </>
            }
            href="/Presse/Newsdetail.html?newsID=%7BBB94347B-929B-11E9-952B-309C23AC5997%7D"
            variant="link"
            showMoreLink={true}
          />
        </div>
      </div>
    </div>
  );
};
