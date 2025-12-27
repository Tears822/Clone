import { Header } from "@/sections/Header";
import { HeroSection } from "@/sections/HeroSection";
import { SponsorsSection } from "@/sections/SponsorsSection";
import { Footer } from "@/sections/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { CookieSettings } from "@/components/CookieSettings";

export const App = () => {
  return (
    <body className="text-neutral-500 text-base not-italic normal-nums font-normal accent-auto bg-white box-border caret-transparent block tracking-[normal] leading-[22.8571px] list-outside list-disc pointer-events-auto text-start indent-[0px] normal-case visible w-full border-separate font-calibri">
      <h2 className="text-amber-600 text-[26.6667px] font-medium box-border caret-transparent leading-[29.3333px] my-5">
        /home/home.html
      </h2>
      <Header />
      <HeroSection />
      <SponsorsSection />
      <div className="box-border caret-transparent">
        <h3 className="text-amber-600 text-[19.2px] font-medium box-border caret-transparent leading-[21.12px] text-center mt-5 mb-2.5">
          Seite teilen
        </h3>
        <div className="relative box-border caret-transparent text-center w-auto mx-auto px-[15px] md:w-[1170px] before:accent-auto before:box-border before:caret-transparent before:text-neutral-500 before:table before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[22.8571px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-calibri after:accent-auto after:box-border after:caret-transparent after:clear-both after:text-neutral-500 after:table after:text-base after:not-italic after:normal-nums after:font-normal after:tracking-[normal] after:leading-[22.8571px] after:list-outside after:list-disc after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:visible after:border-separate after:font-calibri">
          <a
            href="https://www.facebook.com/sharer/sharer.php?u=www.symptomsuche.at"
            className="text-amber-600 box-border caret-transparent inline-block leading-4 w-[35px] mt-[3px] mb-5 mx-[3px] p-2.5 rounded-[50%] font-fontawesome before:accent-auto before:box-border before:caret-transparent before:text-amber-600 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-4 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-fontawesome hover:text-cyan-800 hover:border-cyan-800"
          ></a>
          <a
            href="https://twitter.com/home?status=Seltene%20Erkrankungen%20-%20Symptomsuche"
            className="text-amber-600 box-border caret-transparent inline-block leading-4 w-[35px] mt-[3px] mb-5 mx-[3px] p-2.5 rounded-[50%] font-fontawesome before:accent-auto before:box-border before:caret-transparent before:text-amber-600 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-4 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-fontawesome hover:text-cyan-800 hover:border-cyan-800"
          ></a>
          <a
            href="mailto://office@amplusgesundheit.at"
            className="text-amber-600 box-border caret-transparent inline-block leading-4 w-[35px] mt-[3px] mb-5 mx-[3px] p-2.5 rounded-[50%] font-fontawesome before:accent-auto before:box-border before:caret-transparent before:text-amber-600 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-4 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-fontawesome hover:text-cyan-800 hover:border-cyan-800"
          ></a>
          <a
            href="https://www.linkedin.com/shareArticle?mini=true&url=https://www.symptomsuche.at/"
            className="text-amber-600 box-border caret-transparent hover:text-cyan-800 hover:border-cyan-800"
          >
            <img
              src="https://c.animaapp.com/mjous8k21WFOlV/assets/linkedin.png"
              className="box-border caret-transparent max-w-full p-2.5"
            />
          </a>
          <br className="box-border caret-transparent" />
        </div>
      </div>
      <Footer />
      <CookieBanner />
      <CookieSettings />
      <div className="box-border caret-transparent hidden">
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">Ihre Privatsphäre</div>
          <div className="box-border caret-transparent">
            Einstellmöglichkeiten für Cookies
          </div>
          <div className="box-border caret-transparent">
            <p className="box-border caret-transparent mb-2.5"></p>
            <p className="box-border caret-transparent mb-2.5">
              Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer
              Website zu ermöglichen und Inhalte der Seite für Sie zu
              personalisieren. Diese helfen uns, unsere Websites ständig zu
              verbessern. Zu solchen Cookies gehören Funktionen für soziale
              Netzwerke, Traffic-Analyse und Cookies zur erweiterten Analyse des
              Nutzungsverhaltens. Durch Klicken von &quot;Akzeptieren&quot;
              stimmen Sie der Cookie-Nutzung zu. Um die Nutzung einzelner
              Cookies zu verwalten, klicken Sie bitte auf
              &quot;Cookie-Einstellungen&quot;.
            </p>
            <p className="box-border caret-transparent mb-2.5">
              Da wir Ihr Recht auf Privatsphäre respektieren, können Sie
              entscheiden, ob Sie einige Arten von Cookies nicht zulassen
              möchten. Erfahren Sie mehr über ihre Funktionsweise in den
              verschiedenen Kategorien. Allerdings kann sich das Blockieren
              einiger Arten von Cookies auf Ihr Nutzer-Erlebnis und die
              Funktionalität der Seite auswirken.
            </p>
          </div>
          <div className="box-border caret-transparent"></div>
          <div className="box-border caret-transparent"></div>
          <div className="box-border caret-transparent">false</div>
          <div className="box-border caret-transparent"></div>
        </div>
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">Notwendige</div>
          <div className="box-border caret-transparent">
            Grundsätzlich notwendige Cookies
          </div>
          <div className="box-border caret-transparent">
            <p className="box-border caret-transparent mb-2.5">
              Diese Cookies sind notwendig, damit unsere Website funktioniert,
              und sie können in unseren Systemen nicht ausgeschaltet werden. Sie
              werden in der Regel nur in Reaktion auf Aktionen gesetzt, die Sie
              durchführen und die einer Dienstanfrage gleichkommen, wie
              beispielsweise Ihre Auswahl der Cookies oder die Anmeldung oder
              das Ausfüllen von Formularen. Sie können Ihren Browser so
              einstellen, dass er diese Cookies blockiert oder Sie davor warnt,
              aber dann werden einige Teile unserer Seite nicht funktionieren.
              Diese Cookies speichern keine Informationen, die Ihre persönliche
              Identifizierung zulassen.
            </p>
          </div>
          <div className="box-border caret-transparent">symptomsuche.at</div>
          <div className="box-border caret-transparent">
            JSESSIONID, sympt_zoom
          </div>
          <div className="box-border caret-transparent">false</div>
          <div className="box-border caret-transparent"></div>
        </div>
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">
            Funktionale Cookies
          </div>
          <div className="box-border caret-transparent">
            Mehr Features durch Cookies
          </div>
          <div className="box-border caret-transparent">
            <p className="box-border caret-transparent mb-2.5">
              Diese Cookies sind nicht unbedingt notwendig, erhöhen aber die
              Usability einer Webseite. Wird ein Cookie verwendet, das sich
              Ihren Standort merkt, kann die Website Ihnen beispielsweise lokal
              relevante Informationen zur Verfügung stellen. Daten, die mit
              Hilfe von funktionalen Cookies gesammelt werden, können nicht dazu
              verwendet werden, Sie persönlich zu identifizieren oder Ihre
              Aktivitäten auf anderen Websites zu verfolgen. Auch einmal
              eingegebene Formulardaten, die Größe der Schriftart oder
              ähnliches, können gespeichert werden. Der Einsatz solcher Cookies
              erfolgt erst, wenn die entsprechende Funktion aktiviert oder von
              Ihnen angefordert wurde. Sie können diese Cookies jedoch jederzeit
              deaktivieren.
            </p>
          </div>
          <div className="box-border caret-transparent">login.doccheck.com</div>
          <div className="box-border caret-transparent">PHPSESSID</div>
          <div className="box-border caret-transparent">true</div>
          <div className="box-border caret-transparent"></div>
        </div>
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent">Statistik Cookies</div>
          <div className="box-border caret-transparent">
            Wir möchten Sie verstehen
          </div>
          <div className="box-border caret-transparent">
            <p className="box-border caret-transparent mb-2.5"></p>
            <p className="box-border caret-transparent mb-2.5">
              Diese Cookies sammeln Informationen über das Verhalten der Nutzer
              auf der Seite und ob der Nutzer Fehlermeldungen bekommt.
            </p>
            <p className="box-border caret-transparent mb-2.5">
              So erkennen wir, welche Seiten besucht worden sind und können uns
              ein vollständiges Bild über die Besucher-Aktivitäten auf unseren
              Websites machen. Dabei sammeln oder speichern die Cookies keine
              Informationen, die direkt mit Ihnen als Person in Verbindung
              gebracht werden können. Performance- und Analyse Cookies werden
              aufgrund unseres berechtigten Interesses eingesetzt, das
              Nutzerverhalten auf unseren Websites besser verstehen zu können,
              sobald Sie unsere Websites besuchen. Sie haben jedoch die
              Möglichkeit, diese Cookies über das Aktiv Button oder über die
              Einstellungen in Ihrem Browser jederzeit zu deaktivieren.
            </p>
          </div>
          <div className="box-border caret-transparent">symptomsuche.at</div>
          <div className="box-border caret-transparent">
            _gat_gtag_UA_106623195_1,_ga,_gi
          </div>
          <div className="box-border caret-transparent">true</div>
          <div className="box-border caret-transparent"></div>
        </div>
      </div>
    </body>
  );
};
