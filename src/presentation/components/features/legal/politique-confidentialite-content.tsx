export default function PolitiqueConfidentialiteContent() {
  const companyName = process.env.NEXT_PUBLIC_COMPANY_NAME || "[NOM DE LA SOCIÉTÉ]";
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL || "[EMAIL]";
  const dpoEmail = process.env.NEXT_PUBLIC_DPO_EMAIL || email;
  const address = process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "[ADRESSE]";
  const postalCode = process.env.NEXT_PUBLIC_COMPANY_POSTAL_CODE || "[CODE POSTAL]";
  const city = process.env.NEXT_PUBLIC_COMPANY_CITY || "[VILLE]";

  return (
    <>
      <h2 id="introduction">1. Introduction</h2>
      <p>
        Chez <strong>FreelanSign</strong>, nous prenons très au sérieux la protection de vos données
        personnelles. Cette politique de confidentialité vous explique de manière claire et transparente
        comment nous collectons, utilisons, stockons et protégeons vos données.
      </p>
      <p>
        Nous nous engageons à respecter le Règlement Général sur la Protection des Données (RGPD)
        et la loi Informatique et Libertés modifiée.
      </p>
      <p>
        <strong>Point important :</strong> notre site ne dépose <strong>aucun cookie</strong>, n'utilise{" "}
        <strong>aucun outil de tracking</strong> et ne fait appel à <strong>aucun service d'analytics</strong>.
        Nous respectons votre vie privée dès la conception (privacy by design).
      </p>

      <h2 id="responsable-traitement">2. Responsable du traitement</h2>
      <p>Le responsable du traitement de vos données personnelles est :</p>
      <ul>
        <li>
          <strong>Société :</strong> {companyName}
        </li>
        <li>
          <strong>Adresse :</strong> {address}, {postalCode} {city}
        </li>
        <li>
          <strong>Email :</strong>{" "}
          <a href={`mailto:${email}`}>{email}</a>
        </li>
        <li>
          <strong>Délégué à la Protection des Données (DPO) :</strong>{" "}
          <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a>
        </li>
      </ul>

      <h2 id="donnees-collectees">3. Données collectées</h2>

      <h3 id="formulaire-contact">3.1 Formulaire de contact</h3>
      <p>Lorsque vous utilisez notre formulaire de contact, nous collectons :</p>
      <ul>
        <li>Votre nom et prénom</li>
        <li>Votre adresse email</li>
        <li>Votre message</li>
      </ul>
      <p>
        <strong>Base légale :</strong> Intérêt légitime (Article 6(1)(f) du RGPD) - répondre à vos
        demandes d'information.
      </p>
      <p>
        <strong>Finalité :</strong> Traiter et répondre à vos demandes de contact et de support.
      </p>
      <p>
        <strong>Durée de conservation :</strong> 3 ans à compter de votre dernier contact, sauf
        obligation légale de conservation plus longue.
      </p>

      <h3 id="inscription-beta">3.2 Inscription à la bêta</h3>
      <p>Lorsque vous vous inscrivez à notre programme bêta, nous collectons :</p>
      <ul>
        <li>Votre adresse email</li>
        <li>Votre prénom (optionnel)</li>
      </ul>
      <p>
        <strong>Base légale :</strong> Consentement (Article 6(1)(a) du RGPD) - vous consentez
        expressément à recevoir des informations sur le programme bêta.
      </p>
      <p>
        <strong>Finalité :</strong> Vous informer du lancement de la bêta et vous donner accès au
        produit en avant-première.
      </p>
      <p>
        <strong>Durée de conservation :</strong> Jusqu'à la fin du programme bêta ou jusqu'à votre
        désinscription, puis suppression sous 30 jours.
      </p>

      <h3 id="donnees-techniques">3.3 Données techniques</h3>
      <p>
        <strong>Important :</strong> Contrairement à la majorité des sites web, FreelanSign ne collecte{" "}
        <strong>aucune donnée technique de navigation</strong>.
      </p>
      <p>Nous ne collectons pas :</p>
      <ul>
        <li>Votre adresse IP</li>
        <li>Vos données de navigation (pages visitées, durée, parcours)</li>
        <li>Les informations sur votre navigateur ou appareil</li>
        <li>Aucune donnée via cookies ou autres traceurs</li>
      </ul>
      <p>
        Seuls les journaux techniques standard de notre hébergeur (Vercel) peuvent conserver
        temporairement des données de connexion à des fins de sécurité et de performance,
        conformément à leurs obligations légales.
      </p>

      <h2 id="utilisation-donnees">4. Utilisation de vos données</h2>
      <p>Nous utilisons vos données uniquement pour :</p>
      <ul>
        <li>Répondre à vos demandes de contact et de support</li>
        <li>Vous informer du lancement de la bêta (si vous y êtes inscrit)</li>
        <li>Améliorer nos services en fonction de vos retours</li>
        <li>Respecter nos obligations légales et réglementaires</li>
      </ul>
      <p>
        <strong>Nous ne vendons jamais vos données à des tiers.</strong> Nous ne les utilisons
        jamais à des fins publicitaires ou de profilage.
      </p>

      <h2 id="destinataires">5. Destinataires de vos données</h2>
      <p>Vos données peuvent être transmises à :</p>

      <h3 id="service-emailing">5.1 Service d'envoi d'emails (EmailJS)</h3>
      <p>
        Nous utilisons <strong>EmailJS</strong> pour gérer l'envoi des emails depuis nos formulaires.
        Ce service peut avoir accès aux données que vous nous transmettez via les formulaires.
      </p>
      <p>
        EmailJS est conforme au RGPD et a signé les clauses contractuelles types de l'UE pour
        le transfert de données.
      </p>

      <h3 id="hebergement">5.2 Hébergement (Vercel)</h3>
      <p>
        Notre site est hébergé sur <strong>Vercel</strong>, un service d'hébergement cloud.
        Vercel peut avoir accès à vos données dans le cadre de la maintenance et de la sécurité
        de l'infrastructure.
      </p>
      <p>
        Vercel est conforme au RGPD et certifié selon le Data Privacy Framework UE-États-Unis.
      </p>

      <h3 id="autorites">5.3 Autorités compétentes</h3>
      <p>
        Nous pouvons être amenés à divulguer vos données personnelles si la loi l'exige ou en
        réponse à une procédure judiciaire.
      </p>

      <h2 id="transferts-internationaux">6. Transferts internationaux</h2>
      <p>
        Certains de nos prestataires (notamment Vercel) peuvent être situés en dehors de l'Union
        Européenne, notamment aux États-Unis.
      </p>
      <p>
        Ces transferts sont encadrés par :
      </p>
      <ul>
        <li>Les clauses contractuelles types de la Commission européenne</li>
        <li>Le Data Privacy Framework (DPF) UE-États-Unis</li>
        <li>Des garanties appropriées conformément à l'article 46 du RGPD</li>
      </ul>
      <p>
        Vous pouvez obtenir une copie de ces garanties en nous contactant à l'adresse{" "}
        <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a>.
      </p>

      <h2 id="securite">7. Sécurité de vos données</h2>
      <p>Nous mettons en œuvre des mesures techniques et organisationnelles pour protéger vos données :</p>
      <ul>
        <li>
          <strong>Chiffrement HTTPS :</strong> toutes les communications sont chiffrées via SSL/TLS
        </li>
        <li>
          <strong>Accès restreint :</strong> seules les personnes habilitées ont accès aux données
        </li>
        <li>
          <strong>Minimisation des données :</strong> nous ne collectons que les données strictement
          nécessaires
        </li>
        <li>
          <strong>Pas de cookies :</strong> aucun risque de vol de données via des traceurs tiers
        </li>
        <li>
          <strong>Mises à jour régulières :</strong> nos systèmes sont maintenus à jour
        </li>
        <li>
          <strong>Sauvegardes sécurisées :</strong> vos données sont sauvegardées de manière chiffrée
        </li>
      </ul>

      <h2 id="droits">8. Vos droits</h2>
      <p>
        Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants
        concernant vos données personnelles :
      </p>

      <h3 id="droit-acces">8.1 Droit d'accès (Article 15 RGPD)</h3>
      <p>
        Vous pouvez obtenir la confirmation que nous traitons vos données et accéder à celles-ci.
      </p>

      <h3 id="droit-rectification">8.2 Droit de rectification (Article 16 RGPD)</h3>
      <p>
        Vous pouvez demander la correction de données inexactes ou incomplètes.
      </p>

      <h3 id="droit-effacement">8.3 Droit à l'effacement (Article 17 RGPD)</h3>
      <p>
        Vous pouvez demander la suppression de vos données dans certaines conditions (droit à l'oubli).
      </p>

      <h3 id="droit-limitation">8.4 Droit à la limitation du traitement (Article 18 RGPD)</h3>
      <p>
        Vous pouvez demander la limitation du traitement de vos données dans certains cas.
      </p>

      <h3 id="droit-portabilite">8.5 Droit à la portabilité (Article 20 RGPD)</h3>
      <p>
        Vous pouvez recevoir vos données dans un format structuré et couramment utilisé, et les
        transmettre à un autre responsable de traitement.
      </p>

      <h3 id="droit-opposition">8.6 Droit d'opposition (Article 21 RGPD)</h3>
      <p>
        Vous pouvez vous opposer au traitement de vos données pour des raisons tenant à votre
        situation particulière.
      </p>

      <h3 id="droit-retrait">8.7 Droit de retrait du consentement</h3>
      <p>
        Lorsque le traitement est fondé sur votre consentement (inscription bêta), vous pouvez
        retirer ce consentement à tout moment.
      </p>

      <h3 id="exercer-droits">8.8 Comment exercer vos droits</h3>
      <p>Pour exercer vos droits, contactez-nous :</p>
      <ul>
        <li>
          Par email à <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a>
        </li>
        <li>
          Par courrier à : {companyName}, {address}, {postalCode} {city}
        </li>
      </ul>
      <p>
        Nous nous engageons à répondre à votre demande dans un délai maximum de <strong>1 mois</strong>.
        Ce délai peut être prolongé de 2 mois supplémentaires compte tenu de la complexité et du
        nombre de demandes.
      </p>
      <p>
        Pour des raisons de sécurité, nous pourrons vous demander de justifier de votre identité
        avant de traiter votre demande.
      </p>

      <h2 id="reclamation">9. Droit de réclamation</h2>
      <p>
        Si vous estimez que le traitement de vos données personnelles constitue une violation du RGPD,
        vous avez le droit d'introduire une réclamation auprès de la CNIL (Commission Nationale de
        l'Informatique et des Libertés) :
      </p>
      <ul>
        <li>
          <strong>Site web :</strong>{" "}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            https://www.cnil.fr
          </a>
        </li>
        <li>
          <strong>Adresse :</strong> CNIL - 3 Place de Fontenoy - TSA 80715 - 75334 PARIS CEDEX 07
        </li>
        <li>
          <strong>Téléphone :</strong> 01 53 73 22 22
        </li>
      </ul>

      <h2 id="cookies">10. Cookies et traceurs</h2>
      <p>
        <strong>Bonne nouvelle :</strong> FreelanSign n'utilise <strong>aucun cookie</strong>,{" "}
        <strong>aucun traceur publicitaire</strong>, et <strong>aucun outil d'analytics</strong>.
      </p>
      <p>
        Nous avons fait le choix délibéré de ne pas suivre votre navigation. Vous pouvez utiliser
        notre site en toute tranquillité, sans consentement requis et sans surveillance.
      </p>
      <p>
        Cette approche "privacy by design" garantit :
      </p>
      <ul>
        <li>Aucune collecte de données de navigation</li>
        <li>Aucun profilage comportemental</li>
        <li>Aucune revente de données à des régies publicitaires</li>
        <li>Aucune bannière de consentement intrusive</li>
        <li>Un site plus rapide et plus respectueux</li>
      </ul>

      <h2 id="mineurs">11. Protection des mineurs</h2>
      <p>
        Nos services ne sont pas destinés aux personnes de moins de 18 ans. Nous ne collectons
        pas sciemment de données personnelles concernant des mineurs.
      </p>
      <p>
        Si vous êtes parent ou tuteur légal et que vous pensez que votre enfant nous a fourni
        des données personnelles, contactez-nous immédiatement à{" "}
        <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a> pour que nous puissions supprimer ces
        informations.
      </p>

      <h2 id="modifications">12. Modifications de la politique</h2>
      <p>
        Nous pouvons être amenés à modifier cette politique de confidentialité pour refléter
        les évolutions de nos pratiques ou pour des raisons légales.
      </p>
      <p>
        Toute modification substantielle vous sera notifiée par email (si vous nous avez fourni
        votre adresse) ou via un avis visible sur notre site.
      </p>
      <p>
        La date de dernière mise à jour est indiquée en haut de cette page.
      </p>

      <h2 id="contact-dpo">13. Contact et questions</h2>
      <p>
        Pour toute question concernant cette politique de confidentialité ou le traitement de vos
        données personnelles, contactez notre Délégué à la Protection des Données :
      </p>
      <ul>
        <li>
          <strong>Email :</strong>{" "}
          <a href={`mailto:${dpoEmail}`}>{dpoEmail}</a>
        </li>
        <li>
          <strong>Courrier :</strong> {companyName} - DPO, {address}, {postalCode} {city}
        </li>
      </ul>
      <p>
        Nous nous engageons à vous répondre dans les meilleurs délais et à traiter votre demande
        avec le plus grand soin.
      </p>
    </>
  );
}
