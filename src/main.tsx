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
        <a href="#work">{t("Projects","Projets")}</a>
        <a href="#experience">{t("Experience","Expérience")}</a>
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
          <p className="bio">{t("I build web applications with Java, Spring Boot and React. I’m especially interested in how teams share data and control access to it.","Je développe des applications web en Java, Spring Boot et React. Je m’intéresse au partage des données en équipe et au contrôle des accès.")}</p>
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
      <section className="wrap block" id="work">
        <h2>{t("Selected","Projets")} <em>{t("work","choisis")}</em></h2>
        <article className="feature">
          <div>
            <p className="kicker">{t("Personal project","Projet personnel")} / 2026</p>
            <h3>FlowTrack</h3>
            <p>{t("A shared Kanban board where teammates can plan sprints, assign tickets and see changes as they happen.","Un tableau Kanban partagé pour planifier les sprints, attribuer des tickets et suivre les modifications en direct.")}</p>
            <p>{t("I wanted a ticket assignment to survive a Kafka outage. I saved the change and its pending event in one PostgreSQL transaction, then tested recovery by pausing the broker and replaying events.","Je voulais qu’une attribution reste enregistrée même en cas de panne de Kafka. J’ai sauvegardé la modification et son événement dans une même transaction PostgreSQL, puis testé la reprise en suspendant Kafka et en rejouant les événements.")}</p>
            <p className="stack">Java 21 · Spring Boot · React · PostgreSQL · Kafka · Redis</p>
            <div className="links"><a href={flow}>GitHub <Arrow/></a><a href={flow+"/releases/tag/v1.0.0"}>{t("Download v1.0","Télécharger la v1.0")} <Arrow/></a></div>
          </div>
          <button className="screen" onClick={play} aria-label={t("Play FlowTrack demo","Lire la démo FlowTrack")}>
            <img width="1320" height="760" src="/board.png" alt=""/>
            <span className="play"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1l11 7-11 7Z"/></svg>{t("Watch demo","Voir la démo")} · 1:28</span>
          </button>
        </article>
        <details className="notes">
          <summary>{t("Inside FlowTrack","Choix techniques de FlowTrack")}</summary>
          <div className="notes-grid">
            <div><h4>{t("Recovering from an outage","Reprise après une panne")}</h4><p>{t("The publisher retries outstanding events. Activity and notification consumers check event IDs to prevent duplicate entries during replay.","Le service réessaie d’envoyer les événements en attente. Les consommateurs vérifient les identifiants pour éviter les doublons dans l’historique et les notifications.")}</p><a href={flow+"/blob/main/backend/flowtrack-api/src/test/java/com/flowtrack/events/OutboxIntegrationTest.java"}>{t("Read the integration test","Voir le test d’intégration")} <Arrow/></a></div>
            <div><h4>{t("Measuring board reads","Mesure des temps de lecture")}</h4><p>{t("With 1,000 synthetic tickets and 60 sequential reads per scenario, local p95 response time was 60 ms with a warm Redis cache and 115 ms with a cold cache.","Sur 1 000 tickets synthétiques et 60 lectures successives par scénario, le p95 local atteignait 60 ms avec Redis à chaud et 115 ms à froid.")}</p><a href={flow+"/blob/main/docs/kanban-redis.md"}>{t("See the benchmark","Consulter les mesures")} <Arrow/></a></div>
          </div>
        </details>
        <article className="row">
          <div><p className="kicker">{t("Team project","Projet en équipe")} / 2025</p><h3>{t("Job & internship finder","Emplois et stages")}</h3></div>
          <div><p>{t("Our team built a job search platform for candidates and recruiters. We combined PostgreSQL full-text search with a Python service that ranks listings by candidate profile. Redis caches the recommendations.","Notre équipe a développé une plateforme pour candidats et recruteurs. La recherche plein texte PostgreSQL complète un service Python qui classe les offres selon le profil du candidat. Redis met les recommandations en cache.")}</p>
          <p className="stack">React · Spring Boot · PostgreSQL · Flask · Redis</p><small>{t("Private team repositories","Dépôts privés de l’équipe")}</small></div>
        </article>
        <article className="row">
          <div><p className="kicker">{t("Backend contribution","Contribution backend")} / 2025</p><h3>Cabs</h3></div>
          <div><p>{t("For a team project managing appointments, I developed Spring Boot endpoints for practice ratings, profile updates and password changes. I added regression tests for account permissions.","Sur cette application de prise de rendez-vous en équipe, j’ai développé les API de notation des cabinets, de mise à jour du profil et de changement de mot de passe. J’ai ajouté des tests sur les droits d’accès aux comptes.")}</p><p className="stack">Java · Spring Boot · Spring Data JPA</p><a href={github+"/cabs"}>{t("View my fork","Voir mon fork")} <Arrow/></a></div>
        </article>
      </section>
      <section className="wrap block" id="experience">
        <h2>{t("Experience","Expérience")}</h2>
        <article className="row">
          <div><p className="kicker">{t("Feb – Jun 2026","Févr. – juin 2026")} / Rabat</p><h3>SIN-ONE</h3><p>{t("Full-stack engineering intern","Stage de fin d’études full stack")}</p></div>
          <div><p>{t("I worked on Polysco, SUPMTI’s academic management system. I built React screens that let administrators manage user accounts and assign permissions for each centre.","J’ai travaillé sur Polysco, le système de gestion académique de SUPMTI. J’ai développé des écrans React qui permettent aux administrateurs de gérer les comptes et les permissions par centre.")}</p>
          <p>{t("I configured two-factor authentication and over 50 business roles in Keycloak, integrated a six-branch OpenLDAP directory and handled account synchronization errors between PostgreSQL and LDAP.","J’ai configuré la double authentification et plus de 50 rôles métier dans Keycloak, intégré un annuaire OpenLDAP à six branches et traité les erreurs de synchronisation des comptes entre PostgreSQL et LDAP.")}</p><p className="stack">Java · Spring Boot · Keycloak · OpenLDAP · React</p></div>
        </article>
      </section>
      <section className="wrap block" id="about">
        <h2>{t("About","À propos")} <em>{t("me","de moi")}</em></h2>
        <div className="row">
          <div><p>{t("I’m based in Oujda, Morocco. I started in networks and systems, then moved into software engineering. My favorite part of building FlowTrack was testing what happens when a service goes offline while people are still working.","Je vis à Oujda, au Maroc. J’ai commencé par les systèmes et réseaux avant de me tourner vers le génie informatique. Sur FlowTrack, j’ai particulièrement aimé tester le comportement de l’application quand un service tombe en panne en plein travail.")}</p><a href={cv} download>{t("Download résumé","Télécharger mon CV")} <Arrow direction="down"/></a></div>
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
