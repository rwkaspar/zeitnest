import React from 'react';
import { Link } from 'react-router-dom';
import Einblenden from '../components/Einblenden';
import {
  NestSzene, FaedenKante,
  ZeichenTasse, ZeichenHerz, ZeichenSchild, ZeichenNest, ZeichenBuch, ZeichenHaus, ZeichenHaeuser,
  ZeichenTandem, ZeichenStern, ZeichenDrachen, ZeichenBrille, ZeichenHausHerz, ZeichenSanduhr,
  ZeichenPfeil, ZeichenHaken,
} from '../components/Zeichen';

/*
 * Startseite. Rhythmus: dunkler Kopf (die Uhr leuchtet über dem Nest), helles Papier,
 * getönte Fläche, Papier, farbiger Abschnitt in Nest-Petrol, zum Schluss wieder dunkel.
 */

const WARUM = [
  {
    Zeichen: ZeichenTasse,
    farbe: 'koralle',
    titel: 'Entlastung für Eltern',
    text: 'Finden Sie verlässliche und liebevolle Betreuung für Ihre Kinder – flexibel und in Ihrer Nähe.',
  },
  {
    Zeichen: ZeichenHerz,
    farbe: 'gold',
    titel: 'Sinn & Freude für Helfende',
    text: 'Verbringen Sie wertvolle Zeit mit Kindern – als Wunschoma oder Wunschopa, Studierende:r, Nachbar:in oder Patenfamilie.',
  },
  {
    Zeichen: ZeichenSchild,
    farbe: 'nest',
    titel: 'Vertrauen & Sicherheit',
    text: 'Verifizierte Profile, geprüftes erweitertes Führungszeugnis mit „Geprüft“-Abzeichen und ein Kennenlern-Leitfaden, der Schritt für Schritt zu einem vertrauensvollen Miteinander führt.',
  },
];

const HELFENDE = [
  { Zeichen: ZeichenBuch, titel: 'Studierende & junge Erwachsene', text: 'Babysitting, Nachhilfe und Randzeiten – junge Menschen mit Energie und flexiblen Zeiten.' },
  { Zeichen: ZeichenHaus, titel: 'Nachbarschaftshilfe', text: 'Menschen aus dem Quartier, die verlässlich einspringen – kurze Wege, schnelle Hilfe.' },
  { Zeichen: ZeichenHaeuser, titel: 'Patenfamilien', text: 'Familien helfen Familien: eine gefestigte Familie begleitet eine, die gerade Unterstützung braucht.' },
  { Zeichen: ZeichenTandem, titel: 'Eltern-Tandem', text: 'Alleinerziehende und Eltern, die sich gegenseitig entlasten – gemeinsam ist der Alltag leichter.' },
  { Zeichen: ZeichenStern, titel: 'Ehrenamtliche mit Fachkompetenz', text: 'Vorlese-, Lern- und Musikpaten, Sport und Handwerk – Menschen, die ihr Können weitergeben.' },
];

const FUER_WEN = [
  {
    id: 'kinder',
    Zeichen: ZeichenDrachen,
    farbe: 'gold',
    wer: 'Für Kinder',
    satz: <>Neue Welten entdecken, <em>Wurzeln spüren.</em></>,
    punkte: [
      ['Neue Bezugspersonen', 'Kinder profitieren enorm von stabilen Beziehungen außerhalb der Kernfamilie. Eine Wunschoma oder ein Wunschopa wird zu einer verlässlichen Vertrauensperson – jemand, der zuhört, tröstet und bedingungslos Zeit schenkt.'],
      ['Lebenserfahrung & Geschichten', 'Ältere Menschen bringen einen Schatz an Erfahrungen, Geschichten und Wissen mit, den kein Bildschirm ersetzen kann. Kinder lernen von einer anderen Generation – über frühere Zeiten, Handwerk, Natur und das Leben selbst.'],
      ['Soziale Kompetenz', 'Der Umgang mit verschiedenen Altersgruppen stärkt Empathie, Geduld und Kommunikationsfähigkeit. Kinder lernen, Respekt und Rücksicht gegenüber älteren Menschen zu entwickeln – Werte, die ein Leben lang tragen.'],
      ['Neue Impulse & Hobbys', 'Ob gemeinsam Gärtnern, Backen, Basteln oder Geschichten vorlesen – Wunschgroßeltern bringen andere Interessen und Aktivitäten mit als die Eltern und eröffnen Kindern neue Horizonte.'],
    ],
  },
  {
    id: 'senioren',
    Zeichen: ZeichenBrille,
    farbe: 'koralle',
    wer: 'Für Senioren',
    satz: <>Gebraucht werden, weitergeben, <em>lebendig bleiben.</em></>,
    punkte: [
      ['Sinn & Erfüllung', 'Im Ruhestand fehlt vielen das Gefühl, gebraucht zu werden. Als Wunschoma oder Wunschopa übernehmen Sie eine bedeutungsvolle Rolle – Sie machen einen echten Unterschied im Leben einer Familie.'],
      ['Auch ohne eigene Enkel', 'Nicht jeder hat Enkel – und nicht alle Großeltern leben in der Nähe. Zeitnest ermöglicht auch kinderlosen oder enkellosen Menschen, eine liebevolle Beziehung zu Kindern aufzubauen und Zuneigung weiterzugeben.'],
      ['Aktiv & verbunden bleiben', 'Kinderlachen ist die beste Medizin. Der regelmäßige Kontakt mit jungen Familien hält geistig fit, bringt Freude in den Alltag und schützt vor Einsamkeit – einem der größten Gesundheitsrisiken im Alter.'],
      ['Wissen & Werte weitergeben', 'Ihre Lebenserfahrung ist wertvoll. Ob Kochen, Handwerken, Musik oder einfach Zuhören – geben Sie weiter, was Sie ausmacht, und hinterlassen Sie Spuren im Leben eines Kindes.'],
    ],
  },
  {
    id: 'eltern',
    Zeichen: ZeichenHausHerz,
    farbe: 'nest',
    wer: 'Für Eltern',
    satz: <>Es braucht ein Dorf, um ein Kind <em>großzuziehen.</em></>,
    punkte: [
      ['Zurück zum Dorf-Prinzip', 'Früher kümmerte sich der ganze Stamm um die Kinder – Großeltern, Nachbarn, die Gemeinschaft. Heute tragen Eltern diese Last oft allein. Zeitnest bringt dieses Netzwerk zurück und gibt Eltern die Unterstützung, die früher selbstverständlich war.'],
      ['Paarzeit schützen', 'Was nützt es, wenn Eltern jede Minute dem Kind widmen, aber die Beziehung zum Partner dabei auf der Strecke bleibt? Eine starke Partnerschaft ist das Fundament einer glücklichen Familie. Zeitnest schafft Freiräume für gemeinsame Zeit zu zweit.'],
      ['Me-Time ohne schlechtes Gewissen', 'Ausgebrannte Eltern können nicht die besten Eltern sein. Eine Stunde für sich selbst – ob Sport, Freunde oder einfach Ruhe – ist kein Luxus, sondern notwendig. Und die Kinder sind dabei in liebevollen, erfahrenen Händen.'],
      ['Vertrauen statt Fremde', 'Anders als bei klassischer Kinderbetreuung entsteht hier eine echte, langfristige Beziehung. Die Zeitschenker:innen werden Teil des erweiterten Familienkreises – mit einem Kennenlernen in Ihrem Tempo und nach Ihren Regeln.'],
    ],
  },
  {
    id: 'helfende',
    Zeichen: ZeichenSanduhr,
    farbe: 'salbei',
    wer: 'Für alle, die Zeit schenken',
    satz: <>Ehrenamt, <em>das verbindet.</em></>,
    punkte: [
      ['Unkompliziert starten', 'Kostenlos und ohne Vereinsbürokratie: Profil anlegen, Familien in Ihrer Nähe finden, in Ihrem Tempo kennenlernen. Sie entscheiden selbst, wem Sie Ihre Zeit schenken – der Kennenlern-Leitfaden und verifizierte Profile geben dabei Sicherheit.'],
      ['Anschluss & Gemeinschaft', 'Neu in der Stadt, im Studium oder einfach auf der Suche nach echtem Kontakt? Über Zeitnest finden Sie Familienanschluss und ein Netzwerk im Quartier – Beziehungen, die weit über die Betreuung hinaus tragen.'],
      ['Erfahrung fürs Leben', 'Gerade für junge Helfende ist die Zeit mit Kindern wertvolle Praxis – ob für Pädagogik, Soziale Arbeit oder Medizin. Bewertungen zufriedener Familien werden zu Referenzen, die man vorzeigen kann.'],
      ['Flexibel nach Ihrer Zeit', 'Sie bestimmen, wie viel Sie geben: der feste Nachmittag pro Woche, gelegentliches Einspringen oder Hilfe in den Ferien. Ihr Profil zeigt, was Sie anbieten – Familien richten sich danach.'],
    ],
  },
];

const SCHRITTE = [
  ['Profil erstellen', 'Registrieren Sie sich als Elternteil – oder schenken Sie Zeit und wählen Sie, als was Sie helfen möchten.'],
  ['Passende Person finden', 'Filtern Sie nach Nähe, Helfer-Kategorie und Fähigkeiten – und finden Sie die perfekte Ergänzung für Ihre Familie.'],
  ['Kennenlernen', 'Nutzen Sie unseren Leitfaden für ein erstes Treffen und bauen Sie gegenseitiges Vertrauen auf.'],
  ['Gemeinsam starten', 'Vereinbaren Sie regelmäßige Treffen und genießen Sie die neue Verbindung.'],
];

function LandingPage() {
  return (
    <div className="zn-start">
      {/* ───────── Kopf: die Uhr leuchtet über dem Nest ───────── */}
      <section className="zn-kopf" aria-labelledby="zn-titel">
        <div className="zn-rahmen zn-kopf-raster">
          <div className="zn-kopf-text">
            <p className="augenbraue zn-auf">Wunschgro&szlig;eltern &middot; jetzt in Altm&uuml;hlfranken</p>
            <h1 id="zn-titel" className="zn-titel">
              <span className="zn-auf" style={{ animationDelay: '80ms' }}>Zeit schenken.</span>
              <em className="zn-auf" style={{ animationDelay: '220ms' }}>Zeit gewinnen.</em>
            </h1>
            <p className="zn-lead zn-auf" style={{ animationDelay: '360ms' }}>
              Zeitnest bringt Familien mit Menschen zusammen, die Zeit schenken m&ouml;chten &ndash;
              Wunschgro&szlig;eltern, Studierende, Nachbarn, Patenfamilien.{' '}
              <span className="zn-hell">Kinder erleben Abenteuer, Eltern gewinnen Freiraum, Helfende finden Sinn und Anschluss.</span>
            </p>
            <div className="zn-knoepfe zn-auf" style={{ animationDelay: '500ms' }}>
              <Link to="/register" className="btn btn-glut btn-lg">Jetzt kostenlos registrieren</Link>
              <Link to="/leitfaden" className="btn btn-hell-rand btn-lg">So funktioniert&apos;s</Link>
            </div>
            <ul className="zn-vertrauen zn-auf" style={{ animationDelay: '640ms' }}>
              <li><ZeichenHaken groesse={20} /> Kostenlos &amp; gemeinn&uuml;tzig</li>
              <li><ZeichenHaken groesse={20} /> Gepr&uuml;ftes F&uuml;hrungszeugnis</li>
              <li><ZeichenHaken groesse={20} /> Kennenlernen in Ihrem Tempo</li>
            </ul>
          </div>
          <div className="zn-kopf-bild zn-auf" style={{ animationDelay: '260ms' }}>
            <NestSzene />
          </div>
        </div>
        <FaedenKante />
      </section>

      {/* ───────── Warum ───────── */}
      <section className="zn-abschnitt" aria-labelledby="zn-warum">
        <div className="zn-rahmen">
          <Einblenden>
            <p className="augenbraue zn-ton-koralle">Warum Zeitnest</p>
            <h2 id="zn-warum" className="zn-gross">
              Kinder gewinnen Bezugspersonen, Eltern gewinnen Freiraum.{' '}
              <em className="zn-ton-nest">Wer Zeit schenkt, gewinnt oft am meisten.</em>
            </h2>
          </Einblenden>
          <div className="zn-raster-3">
            {WARUM.map(({ Zeichen, farbe, titel, text }, i) => (
              <Einblenden key={titel} verzoegerung={i * 110} className="karte zn-karte">
                <span className={`zn-plakette zn-plakette-${farbe}`}><Zeichen groesse={26} /></span>
                <h3>{titel}</h3>
                <p>{text}</p>
              </Einblenden>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 01 · Wer Zeit schenkt ───────── */}
      <section className="zn-abschnitt zn-flaeche" aria-labelledby="zn-wer">
        <div className="zn-rahmen">
          <Einblenden className="zn-kopfzeile">
            <div>
              <p className="augenbraue zn-ton-nest">01 &middot; Wer Zeit schenkt</p>
              <h2 id="zn-wer" className="zn-mittel">Wer bei Zeitnest <em>Zeit schenkt.</em></h2>
            </div>
            <p className="zn-beitext">
              Freiwillige Kinderbetreuung hat viele Gesichter. W&auml;hlen Sie bei der Registrierung,
              als was Sie helfen m&ouml;chten &ndash; und Familien finden Sie gezielt nach Kategorie
              und F&auml;higkeiten wie Erste Hilfe, Vorlesen, Musik oder Nachhilfe.
            </p>
          </Einblenden>

          <div className="zn-helfende">
            <Einblenden className="zn-herz">
              <span className="zn-plakette zn-plakette-glut"><ZeichenNest groesse={30} /></span>
              <div>
                <p className="augenbraue">Das Herz von Zeitnest</p>
                <h3>Wunschgro&szlig;eltern</h3>
                <p>Seniorinnen und Senioren, die Enkel-Zeit verschenken &ndash; regelm&auml;&szlig;ig und verl&auml;sslich.</p>
              </div>
            </Einblenden>
            {HELFENDE.map(({ Zeichen, titel, text }, i) => (
              <Einblenden key={titel} verzoegerung={(i % 3) * 90} className={`karte zn-karte zn-klein ${i < 3 ? 'zn-drittel' : 'zn-haelfte'}`}>
                <span className="zn-plakette zn-plakette-nest"><Zeichen groesse={24} /></span>
                <h3>{titel}</h3>
                <p>{text}</p>
              </Einblenden>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 02 · Für wen ───────── */}
      <section className="zn-abschnitt" aria-labelledby="zn-fuer">
        <div className="zn-rahmen">
          <Einblenden>
            <p className="augenbraue zn-ton-koralle">02 &middot; F&uuml;r wen</p>
            <h2 id="zn-fuer" className="zn-mittel">Ein Nest f&uuml;r <em>alle Generationen.</em></h2>
          </Einblenden>

          {FUER_WEN.map(({ id, Zeichen, farbe, wer, satz, punkte }) => (
            <div key={id} className={`zn-gruppe zn-gruppe-${farbe}`}>
              <Einblenden className="zn-gruppe-kopf">
                <span className={`zn-plakette zn-plakette-${farbe} zn-plakette-gross`}><Zeichen groesse={34} /></span>
                <h3 id={`zn-gruppe-${id}`} className="augenbraue">{wer}</h3>
                <p className="zn-gruppe-satz">{satz}</p>
              </Einblenden>
              <ol className="zn-punkte">
                {punkte.map(([titel, text], n) => (
                  <Einblenden als="li" key={titel} verzoegerung={(n % 2) * 100}>
                    <span className="zn-punkt-nr" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
                    <h4>{titel}</h4>
                    <p>{text}</p>
                  </Einblenden>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      {/* ───────── 03 · So funktioniert's ───────── */}
      <section className="zn-petrol" aria-labelledby="zn-so">
        <div className="zn-rahmen zn-abschnitt-innen">
          <Einblenden>
            <p className="augenbraue zn-ton-gold">03 &middot; So funktioniert&apos;s</p>
            <h2 id="zn-so" className="zn-mittel">In vier Schritten <em>zueinander.</em></h2>
          </Einblenden>
          <ol className="zn-zeitstrahl">
            {SCHRITTE.map(([titel, text], n) => (
              <Einblenden als="li" key={titel} verzoegerung={n * 120}>
                <span className="zn-schritt-nr">{String(n + 1).padStart(2, '0')}</span>
                <h3>{titel}</h3>
                <p>{text}</p>
              </Einblenden>
            ))}
          </ol>
          <Link to="/leitfaden" className="zn-weiter">
            Zum Kennenlern-Leitfaden <ZeichenPfeil groesse={22} />
          </Link>
        </div>
      </section>

      {/* ───────── Schluss: wieder dunkel ───────── */}
      <section className="zn-schluss" aria-labelledby="zn-bereit">
        <div className="zn-rahmen">
          <Einblenden>
            <p className="augenbraue">Zeit schenken. Zeit gewinnen.</p>
            <h2 id="zn-bereit" className="zn-gross">Bereit f&uuml;r eine <em>neue Verbindung?</em></h2>
            <p className="zn-schluss-text">
              Registrieren Sie sich jetzt kostenlos und finden Sie Ihr Zeitnest &ndash; mehr Zeit f&uuml;r alle.
            </p>
            <div className="zn-knoepfe zn-mitte">
              <Link to="/register" className="btn btn-glut btn-lg">Kostenlos starten</Link>
              <Link to="/leitfaden" className="btn btn-hell-rand btn-lg">Kennenlern-Leitfaden</Link>
            </div>
          </Einblenden>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
