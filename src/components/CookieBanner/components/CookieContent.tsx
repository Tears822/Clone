import { CookieButtons } from "@/components/CookieBanner/components/CookieButtons";

export const CookieContent = () => {
  return (
    <div className="relative bg-white caret-transparent h-[490px] w-[340px] border border-zinc-500 m-auto py-14 rounded-[10px] border-solid md:h-[435px] md:w-[508px]">
      <div className="bg-[url('https://www.symptomsuche.at/sitemedia/logo.svg')] bg-no-repeat box-border caret-transparent h-12 mt-[-25px] w-[210px] mb-8 mx-auto left-0 top-0"></div>
      <div className="box-border caret-transparent h-[317px] w-[300px] overflow-hidden mx-auto md:h-[260px] md:w-[420px]">
        <p className="text-neutral-500 box-border caret-transparent leading-6 text-justify mb-2.5">
          Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer Website
          zu ermöglichen und Inhalte der Seite für Sie zu personalisieren. Diese
          helfen uns, unsere Websites ständig zu verbessern. Zu solchen Cookies
          gehören Funktionen für soziale Netzwerke, Traffic-Analyse und Cookies
          zur erweiterten Analyse des Nutzungsverhaltens. Durch Klicken von
          &quot;Akzeptieren&quot; stimmen Sie der Cookie-Nutzung zu. Um die
          Nutzung einzelner Cookies zu verwalten, klicken Sie bitte auf
          &quot;Cookie-Einstellungen&quot;.
        </p>
      </div>
      <div className="box-border caret-transparent before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri"></div>
      <CookieButtons />
    </div>
  );
};
