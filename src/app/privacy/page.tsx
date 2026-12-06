export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <p className="text-xs uppercase tracking-[0.28em] text-gold-400">
        Conformitate GDPR
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-gold-100 sm:text-5xl">
        Politica de Confidențialitate & Cookie-uri
      </h1>

      <div className="velvet-card mt-8 space-y-6 rounded-2xl p-8 text-sm leading-relaxed text-ivory-200/80">
        <section>
          <h2 className="font-display text-2xl font-semibold text-gold-200">
            1. Cookie-uri Strict Esențiale
          </h2>
          <p className="mt-2">
            Autentificarea folosește exclusiv cookie-uri de sesiune marcate cu{' '}
            <code className="text-gold-300">HttpOnly</code>,{' '}
            <code className="text-gold-300">Secure</code> și{' '}
            <code className="text-gold-300">SameSite=Lax</code>, inaccesibile
            scripturilor JavaScript din browser.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-gold-200">
            2. Blocarea Scripturilor Neesențiale
          </h2>
          <p className="mt-2">
            Orice script de analiză sau marketing rămâne complet blocat și nu
            este încărcat până când nu îți exprimi acordul explicit în bannerul
            GDPR. Îți poți retrage consimțământul oricând din subsolul paginii.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-gold-200">
            3. Securitate & Jurnalizare IP
          </h2>
          <p className="mt-2">
            Adresele IP sunt procesate în baza interesului legitim pentru
            prevenirea atacurilor brute-force, limitarea ratei de cereri și
            protecția aplicației Trupa Absolut.
          </p>
        </section>
      </div>
    </div>
  );
}
