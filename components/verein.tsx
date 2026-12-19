import Image from "next/image";
import "./verein.css";

export function Verein() {
  return (
    <article className="verein">
      <section className="verein-hero" aria-labelledby="title">
        <div className="verein-hero-content wrap">
          <p className="label place">Prague, 1888</p>
          <h1 id="title">Der Verein</h1>
          <p className="motto">The unexplained is not to be believed.<br />It is to be investigated.</p>
          <a className="enter" href="#society">Enter the Society</a>
        </div>
      </section>
      <section className="society" id="society" aria-labelledby="society-title">
        <div className="wrap society-grid">
          <div>
            <p className="label">The Society</p>
            <h2 id="society-title">The brass plaque</h2>
            <p className="intro">In an elegant townhouse on a quiet street in Prague, a brass plaque beside the entrance reads</p>
            <div className="plaque">
              <span lang="de">Verein zum Studium<br />okkulter Phänomene</span>
              <small>The Society for the Study of Occult Phenomena</small>
            </div>
          </div>
          <div className="history">
            <p className="drop">Decades earlier, a wealthy Bohemian scholar known simply as <strong>the Professor</strong> founded the society. His studies of folklore, religious traditions and unexplained historical events brought him face to face with phenomena that challenged his scientific understanding.</p>
            <p>He collected books, manuscripts, witness accounts and peculiar artefacts. More importantly, he gathered people whose knowledge and experiences might help him understand the inexplicable.</p>
            <p>Among them was a young physician, <strong>Dr Leopold Hartmann</strong>, whose intelligence, methodical thinking and scepticism earned the Professor’s trust. Upon his death, the Professor entrusted Hartmann with his townhouse, collections and a considerable fortune, ensuring that the society’s work would continue.</p>
          </div>
        </div>
      </section>
      <section className="archive" aria-labelledby="archive-title">
        <div className="wrap archive-grid">
          <figure><Image src="/images/der-verein/correspondence.jpg" alt="Handwritten letters and an albumen photograph on a walnut desk, beside a sealed envelope" loading="lazy" width={1536} height={1024} sizes="(max-width: 46rem) 100vw, 50vw" /></figure>
          <div>
            <p className="label">The Correspondence</p>
            <h2 id="archive-title">Letters to Prague</h2>
            <p>Now aged seventy-four, Hartmann oversees an extensive archive, a private library, a laboratory and a growing collection of unusual objects. Letters arrive from across Central Europe, describing peculiar deaths, apparent hauntings, disturbing discoveries and events that defy conventional explanations.</p>
            <p className="refrain">Most can be explained.<br /><em>Some cannot.</em></p>
          </div>
        </div>
      </section>
      <section className="invitation" aria-labelledby="invitation-title">
        <div className="narrow">
          <div className="ornament" aria-hidden="true">◆</div>
          <h2 id="invitation-title">You are among them.</h2>
          <p>When a case deserves closer examination, Hartmann calls upon a small circle of trusted individuals. Physicians, journalists, scholars, clergymen and people whose experiences have taken them beyond the boundaries of conventional knowledge.</p>
          <p>They are united not by a belief in the supernatural, but by a determination to discover the truth.</p>
        </div>
      </section>
      <section className="game" id="game" aria-labelledby="game-title">
        <div className="wrap game-grid">
          <div><h2 id="game-title">About the game</h2><p className="label status">In development and playtesting</p></div>
          <div><p>Der Verein is an investigative tabletop roleplaying game set in late nineteenth-century Central Europe, combining historical realism, criminal mysteries, folklore and subtle supernatural horror.</p>
          <p>Built upon an adapted Year Zero Engine, the game emphasises investigation, deduction, complementary character expertise and collaborative storytelling.</p></div>
        </div>
      </section>
      <footer><p>Somewhere in Central Europe, another letter is already on its way to Prague.</p></footer>
    </article>
  );
}
