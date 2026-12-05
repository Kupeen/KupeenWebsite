import { ADDRESS, CONTACT_EMAIL, DEVELOPER, FACEBOOK_PAGE_URL, SOURCE_CODE_URL } from "../content/site";
import { Footer } from "../sections/Footer";

/**
 * /om-hjemmesiden: who publishes the site (the details the e-commerce act asks a website to show: name, address, email,
 * CVR), where its content comes from, and who built it.
 */
export function AboutSitePage() {
  return (
    <div className="page privacy-page">
      <main className="wrap privacy">
        <a className="back-link" href="/">
          ← Tilbage til forsiden
        </a>
        <h1 className="heading">Om hjemmesiden</h1>
        <p className="lead">Her kan du se, hvem der står bag Kupéens hjemmeside, og hvem du kan kontakte.</p>

        <h2>Udgiver</h2>
        <p>
          Skørping Kulturforening (Kupéen)
          <br />
          {ADDRESS.street}, {ADDRESS.zip} {ADDRESS.town}
          <br />
          CVR-nr. 43067664
          <br />
          Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <br />
          Kontaktperson: Karolina H. Kanstrup
        </p>

        <h2>Indhold</h2>
        <p>
          Foreningen står for indholdet på siden. Arrangementer, nyheder og billeder kommer fra{" "}
          <a href={FACEBOOK_PAGE_URL}>Kupéens Facebook-side</a> og opdateres derfra. Ser du en fejl i et arrangement eller en tekst, så skriv til{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <p>Tekster og billeder tilhører Kupéen eller dem, der har lavet dem, og må ikke bruges andre steder uden tilladelse.</p>

        <h2>Hjemmesiden er lavet af</h2>
        <p>
          {DEVELOPER.name}
          <br />
          Email: <a href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a>
        </p>
        <p>Virker noget på siden ikke, som det skal, er du velkommen til at skrive direkte til mig.</p>

        <h2>Teknik</h2>
        <p>
          Siden drives af Netlify, Inc. Den sætter ingen cookies og bruger ingen sporing; læs mere i vores{" "}
          <a href="/privatliv">privatlivspolitik</a>. Kildekoden er åben på <a href={SOURCE_CODE_URL}>GitHub</a>.
        </p>
      </main>
      <Footer />
    </div>
  );
}
