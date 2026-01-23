export default function MentionsLegalesContent() {
  const companyName = process.env.NEXT_PUBLIC_COMPANY_NAME || "[NOM DE LA SOCIÉTÉ]";
  const legalForm = process.env.NEXT_PUBLIC_COMPANY_LEGAL_FORM || "[FORME JURIDIQUE]";
  const capital = process.env.NEXT_PUBLIC_COMPANY_CAPITAL || "[CAPITAL]";
  const siret = process.env.NEXT_PUBLIC_COMPANY_SIRET || "[SIRET]";
  const vat = process.env.NEXT_PUBLIC_COMPANY_VAT || "[TVA]";
  const address = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "[ADRESSE]";
  const postalCode = process.env.NEXT_PUBLIC_COMPANY_POSTAL_CODE || "[CODE POSTAL]";
  const city = process.env.NEXT_PUBLIC_COMPANY_CITY || "[VILLE]";
  const country = process.env.NEXT_PUBLIC_COMPANY_COUNTRY || "France";
  const phone = process.env.NEXT_PUBLIC_COMPANY_PHONE || "[TÉLÉPHONE]";
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "[EMAIL]";
  const directorName = process.env.NEXT_PUBLIC_DIRECTOR_NAME || "[NOM DU DIRECTEUR]";
  const hostName = process.env.NEXT_PUBLIC_HOST_NAME || "Vercel Inc.";
  const hostAddress = process.env.NEXT_PUBLIC_HOST_ADDRESS || "340 S Lemon Ave #4133, Walnut, CA 91789, USA";

  return (
    <>
      <h2 id="editeur">1. Éditeur du site</h2>
      <p>
        Le site <strong>FreelanSign</strong> (accessible à l'adresse{" "}
        <a href="https://freelansign.fr">https://freelansign.fr</a>) est édité par :
      </p>
      <ul>
        <li>
          <strong>Raison sociale :</strong> {companyName}
        </li>
        <li>
          <strong>Forme juridique :</strong> {legalForm}
        </li>
        {/* <li>
          <strong>Capital social :</strong> {capital}
        </li> */}
        <li>
          <strong>SIRET :</strong> {siret}
        </li>
        {/* <li>
          <strong>Numéro de TVA intracommunautaire :</strong> {vat}
        </li> */}
        <li>
          <strong>Siège social :</strong> {address}, {postalCode} {city}, {country}
        </li>
        {/* <li>
          <strong>Téléphone :</strong> {phone}
        </li> */}
        <li>
          <strong>Email :</strong>{" "}
          <a href={`mailto:${email}`}>{email}</a>
        </li>
      </ul>

      <h2 id="directeur-publication">2. Directeur de la publication</h2>
      <p>
        Le directeur de la publication du site est <strong>{directorName}</strong>.
      </p>

      <h2 id="hebergement">3. Hébergement</h2>
      <p>Le site FreelanSign est hébergé par :</p>
      <ul>
        <li>
          <strong>Hébergeur :</strong> {hostName}
        </li>
        <li>
          <strong>Adresse :</strong> {hostAddress}
        </li>
      </ul>
      <p>
        Les données sont hébergées sur l'infrastructure cloud de Vercel, avec une réplication
        dans plusieurs datacenters pour garantir la disponibilité du service.
      </p>

      <h2 id="contact">4. Contact</h2>
      <p>
        Pour toute question ou demande concernant le site, vous pouvez nous contacter :
      </p>
      <ul>
        <li>
          Par email : <a href={`mailto:${email}`}>{email}</a>
        </li>
        {/* <li>Par téléphone : {phone}</li> */}
        <li>
          Via notre formulaire de contact :{" "}
          <a href="/contact">https://freelansign.fr/contact</a>
        </li>
      </ul>

      <h2 id="propriete-intellectuelle">5. Propriété intellectuelle</h2>
      <p>
        L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, mise en page,
        code source) est la propriété exclusive de {companyName}, sauf mention contraire.
      </p>
      <p>
        Toute reproduction, distribution, modification, adaptation, retransmission ou publication
        de ces différents éléments est strictement interdite sans l'accord écrit préalable de {companyName}.
      </p>
      <p>
        La marque <strong>FreelanSign</strong> ainsi que les logos associés sont des marques
        déposées. Toute utilisation non autorisée de ces marques constitue une contrefaçon
        passible de sanctions civiles et pénales.
      </p>

      <h2 id="donnees-personnelles">6. Protection des données personnelles</h2>
      <p>
        Le site FreelanSign collecte et traite des données à caractère personnel dans le respect
        du Règlement Général sur la Protection des Données (RGPD) et de la loi Informatique et Libertés.
      </p>
      <p>
        Pour en savoir plus sur la gestion de vos données personnelles et l'exercice de vos droits,
        consultez notre{" "}
        <a href="/legal/politique-confidentialite">Politique de Confidentialité</a>.
      </p>

      <h2 id="cookies">7. Cookies et traceurs</h2>
      <p>
        <strong>Excellente nouvelle :</strong> le site FreelanSign n'utilise <strong>aucun cookie</strong>,{" "}
        <strong>aucun traceur publicitaire</strong>, et <strong>aucun outil d'analytics</strong>.
      </p>
      <p>
        Nous respectons votre vie privée et avons fait le choix de ne pas suivre votre navigation.
        Vous pouvez naviguer librement sans consentement, sans bannière intrusive, et sans surveillance.
      </p>

      <h2 id="responsabilite">8. Limitation de responsabilité</h2>
      <p>
        {companyName} s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées
        sur ce site, dont elle se réserve le droit de corriger, à tout moment et sans préavis, le contenu.
      </p>
      <p>
        Toutefois, {companyName} ne peut garantir l'exactitude, la précision ou l'exhaustivité des
        informations mises à disposition sur ce site.
      </p>
      <p>
        En conséquence, {companyName} décline toute responsabilité pour toute inexactitude,
        imprécision ou omission portant sur des informations disponibles sur le site.
      </p>
      <p>
        {companyName} ne pourra être tenue responsable des dommages directs ou indirects résultant
        de l'accès au site ou de l'utilisation du site, y compris l'inaccessibilité, les pertes de
        données, détériorations, destructions ou virus qui pourraient affecter l'équipement informatique
        de l'utilisateur.
      </p>

      <h2 id="liens-externes">9. Liens hypertextes</h2>
      <p>
        Le site FreelanSign peut contenir des liens hypertextes vers d'autres sites. {companyName}{" "}
        n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu
        et à leur politique de confidentialité.
      </p>
      <p>
        La création de liens hypertextes vers le site FreelanSign nécessite l'autorisation écrite
        préalable de {companyName}.
      </p>

      <h2 id="droit-applicable">10. Droit applicable et juridiction</h2>
      <p>
        Les présentes mentions légales sont régies par le droit français. En cas de litige et à défaut
        d'accord amiable, le litige sera porté devant les tribunaux français compétents.
      </p>

      <h2 id="cnil">11. Déclaration CNIL</h2>
      <p>
        Conformément à la loi Informatique et Libertés du 6 janvier 1978 modifiée et au RGPD,
        les traitements de données personnelles mis en œuvre sur le site FreelanSign ont fait
        l'objet d'une inscription au registre des traitements de {companyName}.
      </p>
      <p>
        Pour toute question relative à la protection de vos données personnelles, vous pouvez contacter
        notre Délégué à la Protection des Données (DPO) à l'adresse :{" "}
        <a href={`mailto:${process.env.NEXT_PUBLIC_DPO_EMAIL || email}`}>
          {process.env.NEXT_PUBLIC_DPO_EMAIL || email}
        </a>
      </p>
    </>
  );
}
