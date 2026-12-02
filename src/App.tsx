import ContactForm from './components/ContactForm';

const chevron = (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);

function Photo({
  file,
  alt,
  subject,
  width,
  height,
}: {
  file: string;
  alt: string;
  subject: string;
  width: number;
  height: number;
}) {
  return (
    <img
      className="frame__img"
      src={file}
      srcSet={file.replace('.jpg', '-500.jpg') + ' 500w, ' + file.replace('.jpg', '-960.jpg') + ' 960w, ' + file + ' 1280w'}
      sizes="(max-width: 639px) 100vw, 50vw"
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      decoding="async"
      data-source="stand-in"
      data-subject={subject}
    />
  );
}

function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="rows rows--spec">
      {rows.map(([name, value]) => (
        <li key={name}>
          <span className="rows__name">{name}</span>
          <span className="rows__value">{value}</span>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Vai al contenuto</a>
          <nav className="nav__links" aria-label="Principale">
            <div className="nav__item">
              <a className="nav__link" href="#pezzo">Lavori {chevron}</a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-4">
                    <p className="t-label">I tre lavori</p>
                    <a href="#pezzo">Stampa 3D<span>Parti e prototipi</span></a>
                    <a href="#programma">Software<span>Fogli che diventano programmi</span></a>
                    <a href="#sala">Service audio<span>Impianto e luci in sala</span></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#fantabon">FantaBon</a></div>
            <div className="nav__item"><a className="nav__link" href="#passi">Passi</a></div>
            <div className="nav__item"><a className="nav__link" href="#note">Note</a></div>
          </nav>
          <a className="nav__logo" href="#top">
            <span className="mark" data-mark="arc" aria-hidden="true" />
            Ziodan Workshop
          </a>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#scheda">Invia la scheda</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <p className="hero__kicker"><span className="dot" aria-hidden="true" />Tre lavori su commessa</p>
                <h1 id="hero-h">Stampa 3D e software su commessa</h1>
                <p className="hero__lead">Dal file al pezzo, dal foglio al programma, dalla data alla sala. Il preventivo arriva prima che parta il lavoro.</p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#scheda">Invia la scheda</a>
                </div>
              </div>
              <div className="hero__media span-6 start-7">
                <img
                  src="/assets/img/photo-f82433251.jpg"
                  srcSet="/assets/img/photo-f82433251-500.jpg 500w, /assets/img/photo-f82433251-960.jpg 960w, /assets/img/photo-f82433251.jpg 1280w"
                  sizes="(max-width: 639px) 100vw, 50vw"
                  width={1280}
                  height={1280}
                  alt="Bobina di filamento verde per la stampa 3D, su un panno grigio"
                  style={{ ['--ly-pos' as string]: '50% 45%' }}
                  fetchPriority="high"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="filamento per stampa 3D"
                  data-phone-fill=""
                />
                <div className="ly-float">
                  <div className="ly-float__row"><span>Volume massimo</span></div>
                  <div className="ly-float__title">300 × 300 × 300 mm</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="pezzo" style={{ ['--h' as string]: 1 }} aria-labelledby="pezzo-h">
          <div className="wrap grid">
            <div className="span-6 split-col">
              <h2 id="pezzo-h">Stampa 3D</h2>
              <p className="measure">Parti meccaniche, ricambi e prototipi. Dal modello al piatto, in FDM o in resina.</p>
              <Specs rows={[
                ['Materiali', 'PLA, PETG, ABS, TPU'],
                ['Resina', 'fino a 22 µm'],
                ['Tolleranza', '±0,1 mm'],
                ['Spedizione', 'in Italia'],
              ]} />
            </div>
            <figure className="frame frame--photo frame--fill span-6">
              <Photo file="/assets/img/photo-f152075114.jpg" width={1280} height={962} alt="Tre bobine di filamento grigio e bianco, una sull’altra" subject="filamento per stampa 3D" />
            </figure>
          </div>
        </section>

        <section className="section ground-surface" id="programma" style={{ ['--h' as string]: 1 }} aria-labelledby="programma-h">
          <div className="wrap grid">
            <figure className="frame frame--photo frame--fill span-6">
              <Photo file="/assets/img/photo-f134368874.jpg" width={1280} height={720} alt="Schermo con un programma Python e un grafico a punti" subject="programma su uno schermo" />
            </figure>
            <div className="span-6 start-7 split-col">
              <h2 id="programma-h">Software su misura</h2>
              <p className="measure">Interfacce, gestionali e fogli che diventano un programma. Meno passaggi fatti a mano.</p>
              <div className="ic-row">
                <img className="ic ic-40" src="/assets/icons/react.svg" alt="React" width={40} height={36} />
                <img className="ic ic-40" src="/assets/icons/python.svg" alt="Python" width={40} height={40} />
                <img className="ic ic-40" src="/assets/icons/typescript.svg" alt="Typescript" width={40} height={40} />
                <img className="ic ic-40" src="/assets/icons/nodejs.svg" alt="Node.js" width={35} height={40} />
              </div>
              <Specs rows={[
                ['Linguaggi', 'TypeScript, Python'],
                ['Stack', 'React e Node'],
                ['Dati', 'PostgreSQL, SQLite'],
                ['Consegna', 'un indirizzo web'],
              ]} />
            </div>
          </div>
        </section>

        <section className="section" id="sala" style={{ ['--h' as string]: 1 }} aria-labelledby="sala-h">
          <div className="wrap grid">
            <div className="span-6 split-col">
              <h2 id="sala-h">Service audio</h2>
              <p className="measure">Console, impianto e luci per la serata. La scaletta si decide prima, il volume sul posto.</p>
              <Specs rows={[
                ['Impianto', 'fino a 3000 W'],
                ['Luci', 'LED e teste mobili'],
                ['Radio', 'sotto i 2,5 ms'],
                ['Sala', 'interno o esterno'],
              ]} />
            </div>
            <figure className="frame frame--photo frame--fill span-6">
              <Photo file="/assets/img/photo-f81108916.jpg" width={1280} height={853} alt="Palco vuoto con casse e luci accese, sedie in prima fila" subject="palco con impianto audio" />
            </figure>
          </div>
        </section>

        <section className="section statement" id="frase" data-moment="word-highlight" style={{ ['--h' as string]: 1 }} aria-labelledby="frase-h">
          <div className="wrap">
            <h2 id="frase-h">Come si parte</h2>
            <p className="mo-wh__text">Un file STL o STEP diventa un pezzo, un foglio diventa un programma e una data diventa la sala. Il <strong>preventivo</strong> arriva prima che il lavoro parta.</p>
          </div>
        </section>

        <section className="section ground-inverse" id="fantabon" style={{ ['--h' as string]: 1 }} aria-labelledby="fantabon-h">
          <div className="wrap">
            <h2 id="fantabon-h">FantaBon</h2>
            <p className="measure">La lega non sta più su un foglio. Voti, bonus e rose si calcolano nel browser, su una piattaforma già online.</p>
            <p><a className="link" href="https://fantabon.ziodanworkshop.org">Vedi FantaBon</a></p>
          </div>
        </section>

        <section className="section" id="passi" style={{ ['--h' as string]: 1 }} aria-labelledby="passi-h">
          <div className="wrap">
            <h2 id="passi-h">Tre passi</h2>
            <ol className="rows">
              <li><span className="rows__name">File</span><span className="rows__value">STL, STEP o il foglio</span></li>
              <li><span className="rows__name">Preventivo</span><span className="rows__value">Prima del lavoro</span></li>
              <li><span className="rows__name">Lavoro</span><span className="rows__value">Stampa, programma o sala</span></li>
            </ol>
          </div>
        </section>

        <section className="section faq" id="note" style={{ ['--h' as string]: 1 }} aria-labelledby="note-h">
          <div className="wrap">
            <h2 id="note-h">Note</h2>
            <details>
              <summary>Dove arrivano stampa, software e service</summary>
              <p>Software e CAD da remoto. I pezzi stampati viaggiano in Italia. Il service audio è locale, con trasferte concordate.</p>
            </details>
            <details>
              <summary>Come si quota una stampa</summary>
              <p>Grammi, ore di macchina, precisione e polimero. Il prezzo arriva dopo il file STL o STEP.</p>
            </details>
            <details>
              <summary>Che cos’è FantaBon</summary>
              <p>La piattaforma della lega. È nata per togliere il foglio di mezzo ed è già aperta dal browser.</p>
            </details>
            <details>
              <summary>Si può commissionare un programma</summary>
              <p>Sì. Nella scheda basta scrivere che cosa oggi fate a mano.</p>
            </details>
          </div>
        </section>

        <section className="section" id="scheda" style={{ ['--h' as string]: 1 }} aria-labelledby="scheda-h">
          <div className="wrap grid">
            <div className="span-5">
              <h2 id="scheda-h">Scheda commessa</h2>
              <p className="measure">Nome, il lavoro e due righe sul pezzo o sul problema. La risposta ha un perimetro.</p>
              <p>Lun–ven, 9:00–18:30.</p>
              <p><a className="link" href="mailto:info@ziodanworkshop.org">info@ziodanworkshop.org</a></p>
            </div>
            <div className="span-6 start-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--photo">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">La prossima scheda</h2>
                <p className="t-lead">File, foglio o data. Risposta in giornata.</p>
              </div>
              <a className="btn btn--primary" href="#scheda">Invia la scheda{arrow}</a>
            </div>
            <div className="close__media">
              <img
                src="/assets/img/photo-f171311429.jpg"
                srcSet="/assets/img/photo-f171311429-500.jpg 500w, /assets/img/photo-f171311429-960.jpg 960w, /assets/img/photo-f171311429.jpg 1280w"
                sizes="100vw"
                width={1280}
                height={853}
                alt="Trapano a colonna e attrezzi appesi su un banco da lavoro"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="banco da lavoro"
              />
            </div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  <span className="mark" data-mark="arc" aria-hidden="true" />
                  Ziodan Workshop
                </a>
                <p className="footer__lede">Stampa 3D, software e service audio.</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Lavori</h3>
                <ul>
                  <li><a href="#pezzo">Stampa 3D</a></li>
                  <li><a href="#programma">Software</a></li>
                  <li><a href="#sala">Service audio</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>FantaBon</h3>
                <ul>
                  <li><a href="#fantabon">Il pezzo online</a></li>
                  <li><a href="https://fantabon.ziodanworkshop.org">Vedi FantaBon</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Passi</h3>
                <ul>
                  <li><a href="#passi">File, preventivo, lavoro</a></li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Note</h3>
                <ul>
                  <li><a href="#note">Domande</a></li>
                  <li><a href="#scheda">Scheda</a></li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>© {new Date().getFullYear()} Ziodan Workshop. Product names and logos are trademarks of their owners.</span>
              <span className="socials" />
              <a className="credits" href="credits.html">Photographs via Wikimedia Commons</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
