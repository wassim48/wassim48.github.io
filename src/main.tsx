import {useState, useEffect, useRef} from "react"
import {createRoot} from "react-dom/client"
import "@fontsource-variable/dm-sans"
import "@fontsource/instrument-serif/latin-400-italic.css"
import "./style.css"

const github = "https://github.com/wassim48"
const flow = github + "/flowtrack"
const email = "wassim16lahdoudi@gmail.com"
const linkedIn = "https://www.linkedin.com/in/wassim-lahdoudi/"

function Arrow({direction = "up"}:{direction?: "down" | "up" | "right"}) {
  return <svg className={direction} width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
}

function initialFrench() {
  try {
    const saved=localStorage.getItem("locale")
    if(saved) return saved==="fr"
  } catch {
    // Some browsers restrict storage in private sessions.
  }
  return navigator.language.startsWith("fr")
}

function App() {
  const [fr,setFr]=useState(initialFrench)
  const [menu,setMenu]=useState(false)
  const video = useRef<HTMLVideoElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const t=(en:string, french:string)=>fr ? french : en
  const cv = "/Wassim-Lahdoudi-"+t("EN","FR")+".pdf"
  useEffect(()=>{
    document.documentElement.lang=fr?"fr":"en"
    document.title="Wassim Lahdoudi | "+t("Full-stack engineer","Ingénieur full stack")+" · Java & React"
  },[fr])

  function play(){
    dialog.current?.showModal()
    video.current?.play().catch(()=>{/* Native playback controls remain available. */})
  }

  return <>
    <a className="skip" href="#work">{t("Skip to projects","Aller aux projets")}</a>
    <header id="top" className="wrap">
      <a href="#top" className="brand" aria-label="Wassim Lahdoudi"><img src="/wl.svg" width="43" height="39" alt=""/></a>
      <nav id="navigation" className={menu?"open":""} onClick={()=>setMenu(false)}>
        <a href="#experience">{t("Experience","Expérience")}</a>
        <a href="#work">{t("Projects","Projets")}</a>
        <a href="#about">{t("About","À propos")}</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="actions">
        <button className="language" aria-label={t("Passer en français","Switch to English")} onClick={()=>{
          try {
            localStorage.setItem("locale",fr?"en":"fr")
          } catch {
            // The language choice still applies for this visit.
          }
          setFr(!fr)
        }}><span className={fr?"":"active"}>EN</span> / <span className={fr?"active":""}>FR</span></button>
        <a className="navcv" href={cv} download>{t("Résumé","CV")} <Arrow direction="down"/></a>
        <button className="menu" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?t("Close","Fermer"):"Menu"}</button>
      </div>
    </header>
    <main onClick={()=>setMenu(false)}>
      <section className="hero wrap">
        <div className="intro">
          <div className="availability"><span/>{t("Open to work","Disponible pour un poste")}</div>
          <h1>Wassim<br/>Lahdoudi<span>.</span></h1>
          <p className="role">{t("Full-stack engineer","Ingénieur full stack")}</p>
          <p className="bio">{t("I build web applications with Java, Spring Boot and React. I designed the identity and access management service for a multi-centre academic platform during my final-year internship.","Je développe des applications web en Java, Spring Boot et React. Lors de mon stage de fin d’études, j’ai conçu le service de gestion des identités et des accès d’une plateforme académique multicentre.")}</p>
          <div className="cta">
            <a className="button" href="#work">{t("See my work","Voir mes projets")} <Arrow direction="down"/></a>
            <a className="under" href="#contact">{t("Get in touch","Me contacter")} <Arrow/></a>
          </div>
        </div>
        <figure className="art">
          <img src="/medina.webp" alt="" width="1254" height="1254" fetchPriority="high"/>
          <figcaption><svg width="15" height="15" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>Oujda, {t("Morocco","Maroc")}</figcaption>
        </figure>
      </section>
      <section className="wrap block" id="experience">
        <h2>{t("Professional","Expérience")} <em>{t("experience","professionnelle")}</em></h2>
        <article className="row">
          <div><p className="kicker">{t("Feb – Jun 2026","Févr. – juin 2026")} / Rabat</p><h3>SIN-ONE</h3><p>{t("Java / React intern · PFE","Développeur Java / React · Stage PFE")}</p></div>
          <div>
            <h4>{t("Polysco · Security architecture for an academic platform","Polysco · Socle de sécurité du système académique de SUPMTI")}</h4>
            <p>{t("I was responsible for designing and implementing Polysco’s identity and access management layer at SIN-ONE. The platform serves multiple academic centres through eight microservices behind a Spring Cloud Gateway.","Chez SIN-ONE, j’ai pris en charge la conception et la mise en œuvre du socle de sécurité de Polysco, la plateforme de gestion académique de SUPMTI. L’architecture regroupe huit microservices derrière une passerelle Spring Cloud Gateway.")}</p>
            <p>{t("I set up the Keycloak realm, registered the frontend clients and configured single sign-on and two-factor authentication. I modelled more than 50 business roles and built the Spring Boot service and React console that let administrators grant permissions within their own centres.","J’ai créé le realm Keycloak, déclaré les différentes applications frontend comme clients et configuré la connexion unique et la double authentification. J’ai défini plus de 50 rôles métier et développé le service Spring Boot et la console React qui permettent à chaque administrateur de gérer les habilitations des centres dont il a la charge.")}</p>
            <p className="stack">Java · Spring Boot · React · Spring Cloud Gateway · Keycloak · OpenLDAP · PostgreSQL</p>
            <details className="notes">
              <summary>{t("How I implemented and tested access control","Architecture IAM et tests d’intégration")}</summary>
              <div className="notes-grid">
                <div><h4>{t("From browser sign-in to the API","Du navigateur aux microservices")}</h4>
                <p>{t("I configured OpenID Connect with Authorization Code and PKCE for the frontend clients. I tested OTP enrolment at first sign-in, automatic session renewal and the gateway’s rejection of expired JWTs before routing requests to services discovered through Eureka.","J’ai mis en place le flux Authorization Code avec PKCE pour les clients OpenID Connect. J’ai testé l’activation du second facteur OTP à la première connexion, le renouvellement de session et le rejet des JWT expirés par la passerelle avant routage vers les services enregistrés dans Eureka.")}</p></div>
                <div><h4>{t("Who can grant access?","Qui peut attribuer les droits ?")}</h4>
                <p>{t("I built a React view that connects centres, roles and permissions. A central administrator can manage all centres. A local administrator can change only the centres assigned to them. The IAM API checks that scope on every permission update.","J’ai conçu une interface React qui relie centres, rôles et permissions. Un administrateur global peut intervenir sur tous les centres. Pour un administrateur local, le service IAM vérifie côté serveur que chaque modification concerne bien un centre qui lui est attribué.")}</p></div>
                <div><h4>{t("Directory integration and failure handling","Fédération LDAP et cohérence des comptes")}</h4>
                <p>{t("I structured the OpenLDAP directory into six branches, administered it with phpLDAPadmin and configured Keycloak federation for attributes, groups and roles. I synchronized account creation, updates and deletion between PostgreSQL and OpenLDAP. In a failure test, I verified that PostgreSQL rolled back the account write when LDAP failed.","J’ai structuré OpenLDAP en six branches avec phpLDAPadmin et configuré la fédération dans Keycloak pour les attributs, groupes et rôles. J’ai synchronisé les créations, modifications et suppressions de comptes entre PostgreSQL et OpenLDAP. En simulant une erreur LDAP, j’ai vérifié que PostgreSQL annulait l’écriture du compte.")}</p></div>
              </div>
            </details>
          </div>
        </article>
      </section>
      <section className="wrap block" id="work">
        <h2>{t("Selected","Projets")} <em>{t("work","techniques")}</em></h2>
        <div className="project-index">
          <a href="#pfa">{t("Jobs & internships","Emplois et stages")} <Arrow direction="down"/></a>
          <a href="#flowtrack">FlowTrack <Arrow direction="down"/></a>
          <a href="#cabs">Cabs <Arrow direction="down"/></a>
        </div>
        <article id="pfa" className="row">
          <div><p className="kicker">{t("Team project · PFA","Projet de fin d’année · Équipe")} / 2025</p><h3>{t("Jobs & internships","Recherche d’emploi et de stages")}</h3></div>
          <div>
            <h4>{t("Personalized search for a candidate’s first visit","Recherche plein texte et recommandations personnalisées")}</h4>
            <p>{t("Our team built a platform that brings job and internship listings together for candidates in Morocco. We used PostgreSQL full-text search to shortlist matching offers, then ranked them against each candidate’s profile with a Python service.","Notre équipe a conçu une plateforme qui regroupe des offres d’emploi et de stage au Maroc. Pour personnaliser les résultats dès la première visite, nous avons combiné la recherche plein texte de PostgreSQL avec un moteur de classement développé en Python.")}</p>
            <p>{t("A candidate can search by keyword and save listings. Recruiters can search candidate profiles. I helped integrate the Flask ranking service with Spring Boot and cache its results in Redis.","Les candidats peuvent filtrer les annonces et sauvegarder leurs favoris. Les recruteurs peuvent rechercher des profils. J’ai contribué à l’intégration du service Flask avec Spring Boot et à la mise en cache des recommandations dans Redis.")}</p>
            <p className="stack">React · Spring Boot · PostgreSQL · Python / Flask · Redis</p>
            <details className="notes">
              <summary>{t("How the team ranked results","Du mot-clé à la recommandation")}</summary>
              <div className="notes-grid">
                <div><h4>{t("Narrow the search first","Réduire le nombre d’offres à analyser")}</h4><p>{t("Spring Boot sends the search terms to PostgreSQL. A GIN index on a tsvector column helps identify matching listings. The Python service only scores that shortlist.","Spring Boot transmet les mots-clés à PostgreSQL. Un index GIN sur une colonne tsvector permet de retrouver les annonces pertinentes. Le service Python évalue ensuite uniquement ces résultats.")}</p></div>
                <div><h4>{t("Rank on five criteria","Classer selon cinq critères")}</h4><p>{t("The Flask service scores skills, experience, education, location and posting date. The weighted score lets two people searching for the same term see different rankings. Redis caches the recommendations.","Le service Flask calcule un score pondéré à partir des compétences, de l’expérience, de la formation, de la localisation et de la date de publication. Deux candidats qui saisissent le même mot-clé peuvent ainsi obtenir un classement différent. Redis met les recommandations en cache.")}</p></div>
              </div>
            </details>
          </div>
        </article>
        <article id="flowtrack" className="row">
          <div>
            <p className="kicker">{t("Personal project","Projet personnel")} / 2026</p>
            <h3>FlowTrack</h3>
          <button className="screen" onClick={play} aria-label={t("Play FlowTrack demo","Lire la démo FlowTrack")}>
            <img width="1320" height="760" src="/board.png" alt=""/>
            <span className="play"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1l11 7-11 7Z"/></svg>{t("Watch demo","Voir la démo")} · 1:28</span>
          </button>
          </div>
          <div>
            <h4>{t("Keeping ticket assignments through a Kafka outage","Conserver les attributions pendant une panne de Kafka")}</h4>
            <p>{t("I built a shared board for planning sprints and assigning tickets. In an integration test, I paused Kafka during an assignment and verified that the ticket was saved and the assignee received one notification after recovery.","J’ai développé un tableau Kanban collaboratif pour planifier les sprints et attribuer les tickets. Pour tester la reprise après une panne, j’ai suspendu Kafka pendant une attribution. Le test vérifie que le ticket reste enregistré et que le destinataire reçoit une seule notification à la reprise.")}</p>
            <p className="stack">Java 21 · Spring Boot · React · TypeScript · PostgreSQL · Kafka · Redis</p>
            <div className="links"><a href={flow}>GitHub <Arrow/></a><a href={flow+"/releases/tag/v1.0.0"}>{t("Download v1.0","Télécharger la v1.0")} <Arrow/></a></div>

        <details className="notes">
          <summary>{t("Inside FlowTrack","Choix techniques de FlowTrack")}</summary>
          <div className="notes-grid">
            <div><h4>{t("Recovering from an outage","Reprise après une panne")}</h4><p>{t("The ticket and event commit together in PostgreSQL. The publisher retries outstanding events. Activity and notification consumers check event IDs to prevent duplicate entries during replay.","Une transaction PostgreSQL enregistre le ticket et son événement. Le service réessaie ensuite de publier les événements en attente. Les consommateurs vérifient les identifiants pour éviter les doublons dans l’historique et les notifications.")}</p><a href={flow+"/blob/main/backend/flowtrack-api/src/test/java/com/flowtrack/events/OutboxIntegrationTest.java"}>{t("Read the integration test","Voir le test d’intégration")} <Arrow/></a></div>
            <div><h4>{t("Measuring board reads","Mesure des temps de lecture")}</h4><p>{t("With 1,000 synthetic tickets and 60 sequential reads per scenario, local p95 response time was 60 ms with a warm Redis cache and 115 ms with a cold cache.","Sur 1 000 tickets synthétiques et 60 lectures successives par scénario, le p95 local atteignait 60 ms avec Redis à chaud et 115 ms à froid.")}</p><a href={flow+"/blob/main/docs/kanban-redis.md"}>{t("See the benchmark","Consulter les mesures")} <Arrow/></a></div>
          </div>
        </details>
          </div>
        </article>
        <article id="cabs" className="row">
          <div><p className="kicker">{t("Backend contribution","Contribution backend")} / 2025</p><h3>Cabs</h3></div>
          <div>
            <h4>{t("Practice ratings and account permissions","Avis sur les cabinets et accès aux comptes")}</h4>
            <p>{t("I contributed to the backend of a team appointment app. I built the REST endpoints for rating a practice and updating account details, then added tests covering who can make those changes.","Dans cette application de prise de rendez-vous, j’ai contribué au backend en développant les API de notation des cabinets et de gestion des comptes. J’ai ajouté des tests de régression sur les autorisations.")}</p>
            <p className="stack">Java · Spring Boot · Spring Data JPA</p>
            <a href={github+"/cabs"}>{t("View my fork","Voir mon fork")} <Arrow/></a>
            <details className="notes">
              <summary>{t("My backend contributions","Mes contributions backend")}</summary>
              <div className="notes-grid">
                <div><h4>{t("Patient reviews","Avis des patients")}</h4><p>{t("The ratings API supports creating, editing and deleting a rating. A separate lookup returns the ratings for a given practice.","L’API permet de publier, modifier et supprimer une note. Une requête dédiée récupère les avis associés à un cabinet.")}</p></div>
                <div><h4>{t("Profile management","Gestion du profil")}</h4><p>{t("I implemented account updates and password changes. The permission tests exercise the Spring Boot controller directly.","J’ai développé la modification du profil et le changement de mot de passe. Les tests vérifient les autorisations au niveau du contrôleur Spring Boot.")}</p>
                <a href={github+"/cabs/tree/main/src/test/java/com/cabs/cabs/controller"}>{t("See account tests","Voir les tests d’accès")} <Arrow/></a></div>
              </div>
            </details>
          </div>
        </article>
      </section>
      <section className="wrap block" id="about">
        <h2>{t("About","À propos")} <em>{t("me","de moi")}</em></h2>
        <div className="row">
          <div><p>{t("I’m a software engineer based in Oujda, Morocco. I started in systems and networks before studying computer engineering at EHEI. I enjoy working across the stack, from designing how a service stores data to making it easy for someone to use.","Je suis ingénieur en génie informatique à Oujda, au Maroc. Après un BTS en systèmes et réseaux, j’ai poursuivi mes études à l’EHEI. J’aime suivre une fonctionnalité de bout en bout, de la conception des données à l’interface que l’utilisateur prend en main.")}</p><a href={cv} download>{t("Download résumé","Télécharger mon CV")} <Arrow direction="down"/></a></div>
          <div className="study">
            <div><small>2023 – 2026</small><p>{t("Engineering degree in Computer Engineering","Diplôme d’ingénieur en génie informatique")}<br/>EHEI, Oujda</p></div>
            <div><small>2021 – 2023</small><p>{t("BTS in Computer Systems and Networks","BTS Systèmes et Réseaux Informatiques")}<br/>Lycée Technique Maghreb Arabi, Oujda</p></div>
            <div><small>{t("Languages","Langues")}</small><p>{t("Arabic, French and English","Arabe, français et anglais")}</p></div>
          </div>
        </div>
      </section>
    </main>
    <footer id="contact">
      <div className="wrap">
        <h2>{t("Get in","Me")} <em>{t("touch","contacter")}</em></h2>
        <p>{t("I’m looking for a Java backend or full-stack position in Morocco or abroad. I’m also open to remote roles.","Je recherche un poste en développement Java backend ou full stack au Maroc ou à l’international, avec possibilité de télétravail.")}</p>
        <a className="mail" href={"mailto:"+email}>{email} <Arrow/></a>
        <div className="footlinks"><a href={github}>GitHub <Arrow/></a><a href={linkedIn}>LinkedIn <Arrow/></a><a href="#top">{t("Back to top","Haut de page")} ↑</a></div>
      </div>
    </footer>
    <dialog ref={dialog} aria-label={t("FlowTrack demo","Démo FlowTrack")} onClose={()=>video.current?.pause()} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="videohead">FlowTrack · {t("Two browser sessions","Deux sessions distinctes")}<button autoFocus onClick={()=>dialog.current?.close()}>{t("Close","Fermer")} ×</button></div>
      <video ref={video} controls playsInline preload="none" poster="/board.png" src="/flowtrack.mp4" />
      <a href={flow+"/blob/main/docs/demo.md#video-walkthrough"}>{t("Read the walkthrough","Lire le déroulé de la démo")} <Arrow/></a>
    </dialog>
  </>
}

createRoot(document.getElementById("root")!).render(<App/>)
