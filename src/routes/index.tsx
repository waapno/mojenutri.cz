import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Asterisk, Leaf, MoveUpRight, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import nutritionImage from "@/assets/nutrition.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ing. Ondřej Nový — Výživa bez extrémů | Web v přípravě" },
    { name: "description", content: "Nový prostor pro výživu, zdraví a rovnováhu. Web výživového poradce Ing. Ondřeje Nového právě připravujeme." },
    { property: "og:title", content: "Ing. Ondřej Nový — Výživa bez extrémů" },
    { property: "og:description", content: "Nový web již připravujeme. Výživa, která dává smysl." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const discover = () => document.getElementById("pristup")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  return (
    <div className="landing" data-ready={ready}>
      <header className="site-header">
        <a href="#" className="identity" aria-label="Ing. Ondřej Nový – úvod">
          <Asterisk className="identity-symbol" strokeWidth={1.6} />
          <span><strong>Ing. Ondřej Nový</strong><small>VÝŽIVOVÝ PORADCE</small></span>
        </a>
        <div className="header-right">
          <span className="status"><span className="status-dot" /> NOVÝ WEB JIŽ BRZY</span>
          <button className="header-link" onClick={discover}>Můj přístup <ArrowUpRight size={17} /></button>
        </div>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="short-line" /> NOVÝ ZAČÁTEK JE NA DOSAH</div>
            <h1 id="hero-title">VÝŽIVA.<br />BEZ <span className="highlight">EXTRÉMŮ<svg viewBox="0 0 450 20" aria-hidden="true"><path d="M3 14 Q220 1 447 10" /></svg></span><span className="title-dot">.</span></h1>
            <p className="hero-intro">Méně zákazů. Více rovnováhy.<br />A dobrý pocit ve vlastním těle.</p>
            <p className="hero-description">Připravuji pro vás nový prostor, kde výživa dává smysl.<br className="desktop-break" /> Lidsky, srozumitelně a s ohledem na váš život.</p>
            <button className="primary-button" onClick={discover}>Co pro vás připravuji <ArrowUpRight size={22} /></button>
            <div className="hero-note"><span className="note-line" /><span>Nový web roste. Stejně jako dobré návyky.</span></div>
          </div>
          <div className="hero-art">
            <div className="image-frame">
              <img src={nutritionImage.url} alt="Čerstvá brokolice, avokádo a limetky v moderním zeleném zátiší" width={1024} height={1024} fetchPriority="high" />
              <div className="image-label"><Leaf size={15} /> PŘIROZENĚ. PO VAŠEM.</div>
            </div>
            <div className="round-stamp"><Asterisk size={48} strokeWidth={1.3} /><span>MALÉ KROKY.<br />VELKÁ ZMĚNA.</span></div>
            <div className="image-caption"><span>JÍDLO JE VÍC NEŽ ČÍSLA.</span><span>01 / NOVÁ PERSPEKTIVA</span></div>
          </div>
        </section>
        <div className="principle-strip"><span><Plus /> ODBORNĚ</span><span><Plus /> LIDSKY</span><span><Plus /> BEZ ZBYTEČNÝCH ZÁKAZŮ</span><span><Plus /> DLOUHODOBĚ</span></div>
        <section id="pristup" className="approach" aria-labelledby="approach-title">
          <div className="approach-heading"><div className="eyebrow">VÝŽIVA, KTERÁ ZAPADNE DO ŽIVOTA</div><h2 id="approach-title">Ne další dieta.<br /><span>Nový přístup.</span></h2><p>Každý z nás je jiný. A právě tady začíná<br className="desktop-break" /> cesta k udržitelné změně.</p><ArrowDown className="approach-arrow" size={30} strokeWidth={1.2} /></div>
          <Accordion type="single" collapsible className="approach-list">
            <AccordionItem value="individual"><AccordionTrigger className="approach-trigger"><span className="approach-number">01</span><span>Vy na prvním místě</span></AccordionTrigger><AccordionContent className="approach-content">Vaše potřeby, váš rytmus a vaše cíle. Prostor pro výživu, která respektuje skutečný život, ne dokonalý plán na papíře.</AccordionContent></AccordionItem>
            <AccordionItem value="balance"><AccordionTrigger className="approach-trigger"><span className="approach-number">02</span><span>Rovnováha místo zákazů</span></AccordionTrigger><AccordionContent className="approach-content">Jídlo nemusí být zdrojem stresu. Smyslem je porozumět souvislostem a najít místo pro pestrost, radost i oblíbená jídla.</AccordionContent></AccordionItem>
            <AccordionItem value="habits"><AccordionTrigger className="approach-trigger"><span className="approach-number">03</span><span>Malé kroky, které vydrží</span></AccordionTrigger><AccordionContent className="approach-content">Není nutné změnit všechno ze dne na den. Drobné, realistické návyky mohou být začátkem dlouhodobé změny.</AccordionContent></AccordionItem>
          </Accordion>
        </section>
         <section className="coming-soon"><div><span className="eyebrow"><span className="status-dot" /> WEB V PŘÍPRAVĚ</span><h2>Něco dobrého<br />se <span>připravuje.</span></h2></div><div className="coming-message"><MoveUpRight size={50} strokeWidth={1} /><p>Nový web právě dostává svou podobu.<br />Děkuji, že jste u toho od začátku.</p><span>Ing. Ondřej Nový</span><a className="contact-email" href="mailto:kontakt@mojenutri.cz">kontakt@mojenutri.cz <ArrowUpRight size={17} /></a></div></section>
      </main>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Ing. Ondřej Nový</span><span>VÝŽIVA. ROVNOVÁHA. VY.</span><button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" })}>Zpět nahoru <ArrowUpRight size={15} /></button></footer>
      {ready && <span className="sr-only" data-testid="page-ready">Stránka je připravena</span>}
    </div>
  );
}
