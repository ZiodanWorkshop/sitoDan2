export default function ContactForm() {
  return (
    <form
      className="form"
      action="mailto:info@ziodanworkshop.org"
      method="post"
      encType="text/plain"
      data-endpoint=""
      data-sent="La scheda è partita. Risposta in giornata."
      data-fix="{n} campi da correggere."
      noValidate
    >
      <div className="field">
        <label htmlFor="f-name">Nome</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
        <p className="field__error" id="f-name-err" hidden>Scrivi il nome sulla scheda.</p>
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
        <p className="field__error" id="f-email-err" hidden>Scrivi un indirizzo email con una chiocciola.</p>
      </div>
      <div className="field">
        <label htmlFor="f-work">Lavoro</label>
        <select id="f-work" name="work" required aria-describedby="f-work-err" defaultValue="">
          <option value="" disabled>Scegli un lavoro</option>
          <option>Stampa 3D</option>
          <option>Software</option>
          <option>Service audio</option>
        </select>
        <p className="field__error" id="f-work-err" hidden>Scegli stampa 3D, software o service audio.</p>
      </div>
      <div className="field">
        <label htmlFor="f-note">Nota</label>
        <textarea id="f-note" name="note" required aria-describedby="f-note-err" />
        <p className="field__error" id="f-note-err" hidden>Scrivi il file, la misura o la data.</p>
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">Invia la scheda</button>
      </div>
      <p className="form__status" role="status" data-form-status />
      <p className="t-small">Risposta in giornata, all’indirizzo che scrivi.</p>
    </form>
  );
}
