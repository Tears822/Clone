import { PatientCaseCard } from "@/sections/MainContent/components/PatientCaseCard";

export const SidebarCard = () => {
  return (
    <div className="relative box-border caret-transparent float-left min-h-px w-full px-[15px] md:w-[33.3333%]">
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent"></div>
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">
            <div className="box-border caret-transparent">
              <PatientCaseCard
                imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_case_report_warm_grey_1123[23].jpg"
                imageAlt=""
                title="Patientenfall"
                description="Um Ihnen einen Einblick in die  Möglichkeiten der Behandlung von seltenen Erkrankungen zu geben, findet sich hier ein Patientenfall, der eine seltene Erkrankung behandelt. Es ist ein Beispiel aus der Praxis. Um zu dem Patientenfall zu gelangen, klicken Sie bitte"
                linkUrl="/suche"
                linkText="hier. "
              />
              <PatientCaseCard
                imageUrl="https://c.animaapp.com/mjous8k21WFOlV/assets/AMP_Seltene_Erkrankungen_case_report_warm_grey_1123[23].jpg"
                imageAlt=""
                title="Patientenfall"
                description="Um Ihnen einen Einblick in die  Möglichkeiten der Behandlung von seltenen Erkrankungen zu geben, findet sich hier ein Patientenfall, der eine seltene Erkrankung behandelt. Es ist ein Beispiel aus der Praxis. Um zu dem Patientenfall zu gelangen, klicken Sie bitte "
                linkUrl="https://phc.swisshealthweb.ch/de/article/doi/phc-d.2023.1282973107/"
                linkText="hier. "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
