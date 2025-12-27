import { CookiePanelContent } from "@/components/CookieSettings/components/CookiePanelContent";

export const CookiePanel = () => {
  return (
    <div className="box-border caret-transparent min-h-[285px]">
      <CookiePanelContent
        title="Ihre Cookie-Einstellungen"
        sectionTitle="Ihre Privatsphäre"
        headingText="Einstellmöglichkeiten für Cookies"
        descriptionText={
          'Wir verwenden Cookies, um Ihnen das beste Erlebnis auf unserer Website zu ermöglichen und Inhalte der Seite für Sie zu personalisieren. Diese helfen uns, unsere Websites ständig zu verbessern. Zu solchen Cookies gehören Funktionen für soziale Netzwerke, Traffic-Analyse und Cookies zur erweiterten Analyse des Nutzungsverhaltens. Durch Klicken von "Akzeptieren" stimmen Sie der Cookie-Nutzung zu. Um die Nutzung einzelner Cookies zu verwalten, klicken Sie bitte auf "Cookie-Einstellungen".\n\nDa wir Ihr Recht auf Privatsphäre respektieren, können Sie entscheiden, ob Sie einige Arten von Cookies nicht zulassen möchten. Erfahren Sie mehr über ihre Funktionsweise in den verschiedenen Kategorien. Allerdings kann sich das Blockieren einiger Arten von Cookies auf Ihr Nutzer-Erlebnis und die Funktionalität der Seite auswirken.'
        }
      />
      <CookiePanelContent
        title="Ihre Cookie-Einstellungen"
        sectionTitle="Notwendige"
        headingText="Grundsätzlich notwendige Cookies"
        descriptionText="Diese Cookies sind notwendig, damit unsere Website funktioniert, und sie können in unseren Systemen nicht ausgeschaltet werden. Sie werden in der Regel nur in Reaktion auf Aktionen gesetzt, die Sie durchführen und die einer Dienstanfrage gleichkommen, wie beispielsweise Ihre Auswahl der Cookies oder die Anmeldung oder das Ausfüllen von Formularen. Sie können Ihren Browser so einstellen, dass er diese Cookies blockiert oder Sie davor warnt, aber dann werden einige Teile unserer Seite nicht funktionieren. Diese Cookies speichern keine Informationen, die Ihre persönliche Identifizierung zulassen."
        showCheckbox={false}
        showCookiesList={true}
        cookiesDomain="symptomsuche.at:"
        cookiesNames="JSESSIONID, sympt_zoom"
        containerVariant="hidden"
      />
      <CookiePanelContent
        title="Ihre Cookie-Einstellungen"
        sectionTitle="Funktionale Cookies"
        headingText="Mehr Features durch Cookies"
        descriptionText="Diese Cookies sind nicht unbedingt notwendig, erhöhen aber die Usability einer Webseite. Wird ein Cookie verwendet, das sich Ihren Standort merkt, kann die Website Ihnen beispielsweise lokal relevante Informationen zur Verfügung stellen. Daten, die mit Hilfe von funktionalen Cookies gesammelt werden, können nicht dazu verwendet werden, Sie persönlich zu identifizieren oder Ihre Aktivitäten auf anderen Websites zu verfolgen. Auch einmal eingegebene Formulardaten, die Größe der Schriftart oder ähnliches, können gespeichert werden. Der Einsatz solcher Cookies erfolgt erst, wenn die entsprechende Funktion aktiviert oder von Ihnen angefordert wurde. Sie können diese Cookies jedoch jederzeit deaktivieren."
        showCheckbox={true}
        showCookiesList={true}
        cookiesDomain="login.doccheck.com:"
        cookiesNames="PHPSESSID"
        containerVariant="hidden"
      />
      <CookiePanelContent
        title="Ihre Cookie-Einstellungen"
        sectionTitle="Statistik Cookies"
        headingText="Wir möchten Sie verstehen"
        descriptionText={`Diese Cookies sammeln Informationen über das Verhalten der Nutzer auf der Seite und ob der Nutzer Fehlermeldungen bekommt.

So erkennen wir, welche Seiten besucht worden sind und können uns ein vollständiges Bild über die Besucher-Aktivitäten auf unseren Websites machen. Dabei sammeln oder speichern die Cookies keine Informationen, die direkt mit Ihnen als Person in Verbindung gebracht werden können. Performance- und Analyse Cookies werden aufgrund unseres berechtigten Interesses eingesetzt, das Nutzerverhalten auf unseren Websites besser verstehen zu können, sobald Sie unsere Websites besuchen. Sie haben jedoch die Möglichkeit, diese Cookies über das Aktiv Button oder über die Einstellungen in Ihrem Browser jederzeit zu deaktivieren.`}
        showCheckbox={true}
        showCookiesList={true}
        cookiesDomain="symptomsuche.at:"
        cookiesNames="_gat_gtag_UA_106623195_1,_ga,_gi"
        containerVariant="hidden"
      />
    </div>
  );
};
