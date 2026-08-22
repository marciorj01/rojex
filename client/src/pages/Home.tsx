/**
 * Direção visual: Núcleo Operacional — infraestrutura cloud em azul-noturno,
 * assimetria editorial, linhas de circuito e interações precisas.
 */
import { useState } from "react";
import "../rojex-refinements.css";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Blocks,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Layers3,
  Menu,
  MessageCircle,
  Monitor,
  MoveRight,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Moon,
  X,
  Zap,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useForm } from "react-hook-form";
import { trpc } from "@/lib/trpc";
import { useTheme } from "@/contexts/ThemeContext";
import { toast } from "sonner";

const logoUrl = "/manus-storage/rojex-logo_e0798b3a.webp";
const whatsappNumber = "5541991080293";
const whatsappLink = (message: string) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
type ConversionContext = {
  cta: string;
  area: string;
  intent: string;
};
type UmamiTracker = {
  track?: (eventName: string, data?: Record<string, string>) => void;
};
const trackAnalyticsEvent = (eventName: string, data: Record<string, string>) => {
  if (typeof window === "undefined") return;
  const tracker = (window as typeof window & { umami?: UmamiTracker }).umami;
  tracker?.track?.(eventName, data);
};
const trackWhatsAppConversion = (context: ConversionContext) => trackAnalyticsEvent("whatsapp_contact_click", context);
const activationTargets = {
  studio: {
    socialKit: null as string | null,
    websiteTemplates: null as string | null,
    motionKit: null as string | null,
  },
  systems: {
    advocacia: null as string | null,
    delivery: null as string | null,
  },
};

const systems = [
  {
    index: "01",
    title: "ROJEX Advocacia",
    description:
      "Processos, prazos e clientes organizados em uma operação jurídica mais clara.",
    tag: "Gestão jurídica",
    action: "Abrir uma demonstração",
    icon: ShieldCheck,
    accent: "cyan",
    preview: "advocacia",
    demoUrl: activationTargets.systems.advocacia,
  },
  {
    index: "02",
    title: "ROJEX Imóveis & Vistorias",
    description:
      "Laudos, avaliações e rotinas imobiliárias reunidos em um fluxo confiável.",
    tag: "Gestão imobiliária",
    action: "Em desenvolvimento",
    icon: Layers3,
    accent: "blue",
    preview: null,
    demoUrl: null as string | null,
  },
  {
    index: "03",
    title: "ROJEX Delivery / Food",
    description:
      "Cardápio digital e gestão de pedidos para uma venda direta, sem taxa por pedido.",
    tag: "Operação de food",
    action: "Abrir uma demonstração",
    icon: ShoppingBag,
    accent: "violet",
    preview: "delivery",
    demoUrl: activationTargets.systems.delivery,
  },
];

const plans = [
  {
    name: "Cloud Starter",
    price: "49,90",
    note: "Para landing pages, portfólios e blogs.",
    features: ["Ambiente cloud gerenciado", "Certificado SSL", "Suporte humano"],
    action: "Ativar base Starter",
    featured: false,
  },
  {
    name: "Cloud Pro",
    price: "99,90",
    note: "Para empresas, e-commerce e operações em crescimento.",
    features: ["Recursos expandidos", "Migração sem custo", "Acompanhamento de implantação"],
    action: "Mapear Cloud Pro",
    featured: true,
  },
  {
    name: "Cloud Dedicated",
    price: "199,90",
    note: "Para sistemas SaaS e operações que pedem um ambiente dedicado.",
    features: ["Servidor dedicado", "Configuração sob medida", "Suporte prioritário"],
    action: "Solicitar arquitetura",
    featured: false,
  },
];

const studioItems = [
  {
    title: "Kits para redes sociais",
    text: "Materiais editáveis para advocacia, imobiliário e gastronomia.",
    marker: "Canva",
    price: "A partir de R$ 47,00",
    image: "/manus-storage/rojex-studio-social-kit_87fffc92.png",
    alt: "Conjunto conceitual de peças editáveis para redes sociais",
    purchaseUrl: activationTargets.studio.socialKit,
  },
  {
    title: "Sites prontos para ativar",
    text: "Templates WordPress e HTML pensados para uma presença mais rápida.",
    marker: "Web",
    price: "A partir de R$ 97,00",
    image: "/manus-storage/rojex-studio-web-templates_f9211748.png",
    alt: "Template conceitual de site em laptop e painéis de navegador",
    purchaseUrl: activationTargets.studio.websiteTemplates,
  },
  {
    title: "Vídeos e vinhetas editáveis",
    text: "Pacotes criativos para adaptar e publicar pelo CapCut.",
    marker: "Motion",
    price: "A partir de R$ 67,00",
    image: "/manus-storage/rojex-studio-motion-kit_13bb7b84.png",
    alt: "Kit conceitual de motion design com telas e fita de movimento",
    purchaseUrl: activationTargets.studio.motionKit,
  },
];

type SystemPreview = "advocacia" | "delivery";
type BriefingValues = {
  name: string;
  company: string;
  email: string;
  projectType: string;
  stage: string;
  goal: string;
  timeline: string;
  budget: string;
  notes: string;
};

const faqItems = [
  {
    question: "O que encontro no ROJEX Studio?",
    answer: "O Studio reúne materiais digitais preparados para adaptação, como kits para redes sociais, templates de sites e vídeos ou vinhetas editáveis. Cada produto informa o formato e o seu estado de ativação.",
  },
  {
    question: "Os produtos digitais já podem ser comprados pelo site?",
    answer: "Os produtos aparecem no carrossel com seus valores de referência. Enquanto o checkout individual não estiver publicado, o botão direciona a conversa para o WhatsApp e informa que a ativação está em andamento.",
  },
  {
    question: "A ROJEX desenvolve sistemas além dos produtos apresentados?",
    answer: "Sim. A frente de Software organiza soluções para fluxos específicos e a área de projetos sob medida é indicada quando a operação exige uma arquitetura, uma interface ou uma integração própria.",
  },
  {
    question: "Como funciona a migração para a ROJEX Cloud?",
    answer: "A migração começa pelo mapeamento do cenário atual. A ROJEX avalia a base do projeto, organiza a transição e direciona a infraestrutura compatível com a operação, sem prometer uma configuração única para todos os casos.",
  },
  {
    question: "Quando posso testar uma demonstração de sistema?",
    answer: "As prévias da página explicam a experiência de cada sistema. O teste em ambiente funcional será liberado quando os subdomínios de demonstração estiverem publicados; até lá, é possível solicitar uma apresentação pelo WhatsApp.",
  },
  {
    question: "O que devo informar no briefing?",
    answer: "Descreva o núcleo de interesse, o objetivo principal, o estágio atual e o prazo desejado. O formulário transforma essas respostas em uma mensagem estruturada para o atendimento inicial no WhatsApp.",
  },
];

function SectionLabel({ children, index }: { children: string; index: string }) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <i />
      <p>{children}</p>
    </div>
  );
}

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPreview, setSelectedPreview] = useState<SystemPreview | null>(null);
  const [previewTab, setPreviewTab] = useState<"visao" | "fluxo">("visao");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");
  const newsletterMutation = trpc.newsletter.subscribe.useMutation({
    onSuccess: ({ status }) => {
      setNewsletterError("");
      setNewsletterEmail("");
      setNewsletterConsent(false);
      trackAnalyticsEvent("newsletter_signup", { source: "footer", status });
      toast.success(status === "already_subscribed" ? "Este e-mail já está na lista ROJEX." : "Inscrição confirmada. Você entrou na lista ROJEX.");
    },
    onError: () => {
      setNewsletterError("Não foi possível concluir a inscrição agora. Tente novamente em instantes.");
    },
  });
  const briefingForm = useForm<BriefingValues>({
    defaultValues: {
      name: "",
      company: "",
      email: "",
      projectType: "",
      stage: "",
      goal: "",
      timeline: "",
      budget: "",
      notes: "",
    },
  });
  const isAdvocaciaPreview = selectedPreview === "advocacia";
  const previewTitle = isAdvocaciaPreview ? "ROJEX Advocacia" : "ROJEX Delivery / Food";
  const previewDescription = isAdvocaciaPreview
    ? "Uma visão navegável de como a central jurídica organiza a rotina de processos e prazos."
    : "Uma visão navegável de como o painel operacional organiza pedidos e cardápio.";

  const openPreview = (preview: SystemPreview) => {
    setPreviewTab("visao");
    setSelectedPreview(preview);
  };

  const sendBriefingToWhatsApp = briefingForm.handleSubmit((values) => {
    const message = [
      "Olá, ROJEX. Quero enviar um briefing.",
      "",
      `Nome: ${values.name}`,
      `Empresa: ${values.company || "Não informada"}`,
      `E-mail: ${values.email || "Não informado"}`,
      `Núcleo de interesse: ${values.projectType}`,
      `Estágio atual: ${values.stage || "Não informado"}`,
      `Objetivo: ${values.goal}`,
      `Prazo desejado: ${values.timeline || "Não informado"}`,
      `Faixa de investimento: ${values.budget || "Não informada"}`,
      `Observações: ${values.notes || "Nenhuma"}`,
    ].join("\n");

    trackWhatsAppConversion({ cta: "briefing_submit", area: "contato", intent: values.projectType });
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  });

  const submitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterConsent) {
      setNewsletterError("Confirme que leu a política de privacidade para entrar na lista.");
      return;
    }
    setNewsletterError("");
    newsletterMutation.mutate({ email: newsletterEmail, consent: true });
  };

  return (
    <div className={`site-shell site-shell--${theme}`}>
      <header className="site-header" aria-label="Navegação principal">
        <a className="brand-lockup" href="#inicio" aria-label="ROJEX, ir ao início">
          <img src={logoUrl} alt="ROJEX" />
        </a>

        <button
          className="mobile-menu-trigger"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "primary-nav primary-nav--open" : "primary-nav"}>
          <a href="#sistemas" onClick={() => setMenuOpen(false)}>Sistemas</a>
          <a href="#cloud" onClick={() => setMenuOpen(false)}>Cloud</a>
          <a href="#studio" onClick={() => setMenuOpen(false)}>Studio</a>
          <a href="#projetos" onClick={() => setMenuOpen(false)}>Sob medida</a>
          <button className="theme-toggle" type="button" onClick={() => toggleTheme?.()} aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"} title={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}>
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}<span>{theme === "dark" ? "Claro" : "Escuro"}</span>
          </button>
          <a className="nav-cta" href={whatsappLink("Olá, quero conversar com a ROJEX sobre uma solução digital.")} target="_blank" rel="noreferrer" onClick={() => { trackWhatsAppConversion({ cta: "header_contact", area: "navegacao", intent: "solucao_digital" }); setMenuOpen(false); }}>
            Falar com a ROJEX <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-arc hero-arc--one" aria-hidden="true" />
          <div className="hero-arc hero-arc--two" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-copy">
              <div className="eyebrow eyebrow--active"><span /> Ecossistema ROJEX</div>
              <h1>
                Sua operação digital,
                <em> conectada de ponta a ponta.</em>
              </h1>
              <p className="hero-lede">
                Design de alta performance, infraestrutura cloud e sistemas inteligentes organizados em uma única parceria técnica.
              </p>
              <div className="hero-actions">
                <a className="button button--primary" href="#sistemas">
                  Mapear sistemas <MoveRight size={18} />
                </a>
                <a className="button button--ghost" href="#cloud">
                  Conhecer a cloud <ArrowDownRight size={18} />
                </a>
              </div>
              <div className="hero-footnote">
                <div className="status-pip"><span /> Núcleos em expansão</div>
                <p>Software, cloud, design e projetos sob medida.</p>
              </div>
            </div>

            <div className="hero-visual" aria-label="Visão geral dos núcleos ROJEX">
              <img className="hero-art" src="/manus-storage/rojex-hero-core_020f1249.png" alt="Composição abstrata de tecnologia e infraestrutura cloud" />
              <div className="signal signal--top"><span /> ROJEX / CORE</div>
              <div className="interface-window">
                <div className="window-bar">
                  <div className="window-dots"><i /><i /><i /></div>
                  <span>visão integrada</span>
                  <Activity size={15} />
                </div>
                <div className="window-body">
                  <div className="window-main">
                    <div className="main-panel-title"><span>Ativações</span><b>4 núcleos</b></div>
                    <div className="pulse-chart">
                      <svg viewBox="0 0 420 130" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                          <linearGradient id="chart-stroke" x1="0" x2="1">
                            <stop offset="0%" stopColor="#14b9e4" stopOpacity=".35" />
                            <stop offset="100%" stopColor="#4d7cff" />
                          </linearGradient>
                          <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
                            <stop offset="0%" stopColor="#0dd6eb" stopOpacity=".28" />
                            <stop offset="100%" stopColor="#0dd6eb" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d="M0 116 C25 102, 40 110, 64 82 S100 95, 122 58 S165 90, 190 64 S230 72, 252 42 S302 53, 330 24 S380 51, 420 10 L420 130 L0 130 Z" fill="url(#chart-fill)" />
                        <path d="M0 116 C25 102, 40 110, 64 82 S100 95, 122 58 S165 90, 190 64 S230 72, 252 42 S302 53, 330 24 S380 51, 420 10" fill="none" stroke="url(#chart-stroke)" strokeWidth="3" />
                      </svg>
                    </div>
                    <div className="window-metrics">
                      <div><span>Software</span><strong>01</strong></div>
                      <div><span>Cloud</span><strong>02</strong></div>
                      <div><span>Studio</span><strong>03</strong></div>
                    </div>
                  </div>
                  <aside className="window-side">
                    <div className="side-caption">Mapa de soluções</div>
                    <div className="solution-unit"><Code2 /><span>Software</span><b>01</b></div>
                    <div className="solution-unit"><Cloud /><span>Cloud</span><b>02</b></div>
                    <div className="solution-unit"><Sparkles /><span>Studio</span><b>03</b></div>
                    <div className="solution-unit"><Blocks /><span>Custom</span><b>04</b></div>
                  </aside>
                </div>
              </div>
              <div className="hero-orbit-card">
                <span className="orbit-dot" />
                <p>Progresso sem dispersão.</p>
                <strong>Um ecossistema, quatro frentes.</strong>
              </div>
            </div>
          </div>
          <div className="scroll-cue"><span /> role para explorar</div>
        </section>

        <section className="statement-band">
          <p>ROJEX é onde <span>clareza visual</span>, <span>performance técnica</span> e <span>operação digital</span> passam a trabalhar juntas.</p>
          <div className="band-mark"><i /><i /><i /><i /></div>
        </section>

        <nav className="core-route" aria-label="Mapa de ativação ROJEX">
          <div className="core-route-inner">
            <div className="core-route-title"><span>RX</span><p>Mapa de ativação<br /><b>um núcleo, quatro frentes</b></p></div>
            <div className="core-route-nodes">
              <a href="#sistemas"><span>01</span><b>Software</b><small>mapear</small></a>
              <a href="#cloud"><span>02</span><b>Cloud</b><small>migrar</small></a>
              <a href="#studio"><span>03</span><b>Studio</b><small>ativar</small></a>
              <a href="#projetos"><span>04</span><b>Custom</b><small>alinhar</small></a>
            </div>
          </div>
        </nav>

        <section className="systems-section" id="sistemas">
          <div className="section-shell">
            <div className="section-intro intro-split">
              <div>
                <SectionLabel index="01">ROJEX SOFTWARE</SectionLabel>
                <h2>Software que entende o trabalho antes de organizar a tela.</h2>
              </div>
              <p>Construímos sistemas específicos para fluxos reais: menos retrabalho, mais clareza para quem opera e uma experiência mais segura para quem é atendido.</p>
            </div>

            <div className="module-telemetry" aria-label="Dados do núcleo de software">
              <span>NÚCLEO 01 / MAPEAMENTO ATIVO</span><div><i /><i /><i /><i /></div><p>Fluxo <b>→</b> Interface <b>→</b> Dados <b>→</b> Atendimento</p>
            </div>
            <div className="activation-axis activation-axis--software" aria-hidden="true"><span>RX SIGNAL / 01</span><i /><b>mapear</b><i /><b>organizar</b><i /><b>operar</b></div>

            <div className="systems-grid">
              {systems.map((system) => {
                const Icon = system.icon;
                return (
                  <article className={`system-card system-card--${system.accent}`} key={system.index}>
                    <div className="card-topline"><span>{system.index}</span><span>{system.tag}</span></div>
                    <div className="system-icon"><Icon size={24} /></div>
                    <h3>{system.title}</h3>
                    <p>{system.description}</p>
                    {system.action === "Em desenvolvimento" ? (
                      <span className="availability"><i /> {system.action}</span>
                    ) : system.demoUrl ? (
                      <a href={system.demoUrl} target="_blank" rel="noreferrer" className="card-link">Testar ambiente <ArrowUpRight size={17} /></a>
                    ) : (
                      <div className="demo-actions"><button type="button" className="card-link card-link--button" onClick={() => openPreview(system.preview as SystemPreview)}>Abrir prévia guiada <ArrowUpRight size={17} /></button><span><i /> ambiente real aguardando ativação</span></div>
                    )}
                    <div className="system-line" aria-hidden="true"><span /><span /><span /></div>
                  </article>
                );
              })}
            </div>

            <div className="software-highlight">
              <div className="software-highlight-copy">
                <span className="eyebrow">Soluções que crescem junto</span>
                <h3>Seu negócio não precisa se adaptar a um sistema genérico.</h3>
                <p>Quando a operação exige outra camada de personalização, a ROJEX desenha o caminho técnico de ponta a ponta.</p>
                <a className="text-link" href="#projetos">Ver projetos sob medida <MoveRight size={17} /></a>
              </div>
              <img src="/manus-storage/rojex-software-panel_eb0e9e35.png" alt="Painel conceitual de uma plataforma de software" />
            </div>
          </div>
        </section>

        <section className="cloud-section" id="cloud">
          <div className="cloud-backdrop" aria-hidden="true"><img src="/manus-storage/rojex-cloud-node_71694e9b.png" alt="" /></div>
          <div className="section-shell cloud-layout">
            <div className="cloud-copy">
              <SectionLabel index="02">ROJEX CLOUD</SectionLabel>
              <h2>Hospedagem cloud com suporte humano de verdade.</h2>
              <p>Traga seu projeto da Hostinger, GoDaddy ou Locaweb com migração sem custo e uma transição planejada para manter a continuidade da sua presença digital.</p>
              <div className="cloud-proof">
                <span><ShieldCheck size={19} /> Migração orientada</span>
                <span><Server size={19} /> Ambiente preparado</span>
                <span><Zap size={19} /> Evolução acompanhada</span>
              </div>
              <a className="button button--primary" href={whatsappLink("Olá, quero planejar a migração do meu projeto para a ROJEX Cloud.")} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "cloud_migration", area: "cloud", intent: "migracao" })}>Planejar migração <ArrowUpRight size={18} /></a>
            </div>

            <div className="cloud-terminal" aria-label="Resumo de infraestrutura ROJEX Cloud">
              <div className="terminal-header"><span>rojex.cloud</span><div><i /><i /></div></div>
              <div className="terminal-content">
                <p className="terminal-command">&gt; selecione o nível do seu projeto</p>
                <div className="terminal-row"><span>01</span><b>Landing pages e conteúdo</b><em>Starter</em></div>
                <div className="terminal-row"><span>02</span><b>Empresas e e-commerce</b><em>Pro</em></div>
                <div className="terminal-row"><span>03</span><b>Sistemas e produtos SaaS</b><em>Dedicated</em></div>
                <div className="terminal-foot"><span className="terminal-cursor" /> suporte que acompanha a operação</div>
              </div>
            </div>
          </div>
        </section>

        <section className="plans-section" aria-labelledby="plans-title">
          <div className="section-shell">
            <div className="plans-heading">
              <div><SectionLabel index="PLANOS">A partir de</SectionLabel><h2 id="plans-title">Infraestrutura no ritmo da sua operação.</h2></div>
              <p>Escolha uma base inicial. Se o seu cenário pedir uma arquitetura diferente, organizamos uma solução compatível com o seu projeto.</p>
            </div>
            <div className="deployment-telemetry" aria-label="Mapa de capacidade da ROJEX Cloud"><span>CLUSTER CLOUD / NÚCLEO 02</span><div><i /> Ambiente pronto <i /> Migração mapeada <i /> Escala assistida</div><p>Defina a base. Nós organizamos a implantação.</p></div>
            <div className="activation-axis activation-axis--cloud" aria-hidden="true"><span>RX SIGNAL / 02</span><i /><b>dimensionar</b><i /><b>migrar</b><i /><b>escalar</b></div>
            <div className="plans-grid">
              {plans.map((plan) => (
                <article className={plan.featured ? "price-card price-card--featured" : "price-card"} key={plan.name}>
                  {plan.featured && <span className="plan-badge">Mais escolhido</span>}
                  <p className="plan-name">{plan.name}</p>
                  <div className="price"><small>R$</small><strong>{plan.price}</strong><span>/mês</span></div>
                  <p className="plan-note">{plan.note}</p>
                  <ul>{plan.features.map((feature) => <li key={feature}><Check size={16} /> {feature}</li>)}</ul>
                  <a href={whatsappLink(`Olá, tenho interesse no ${plan.name} da ROJEX Cloud.`)} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: `cloud_${plan.name.toLowerCase().replaceAll(" ", "_")}`, area: "cloud_planos", intent: plan.name })} className={plan.featured ? "plan-action plan-action--solid" : "plan-action"}>{plan.action} <ArrowUpRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="studio-section" id="studio">
          <div className="section-shell">
            <div className="studio-heading">
              <div>
                <SectionLabel index="03">ROJEX STUDIO</SectionLabel>
                <h2>Produtos digitais para colocar sua comunicação em movimento.</h2>
              </div>
              <div><p>Recursos criativos e prontos para adaptar. Escolha o material, personalize a sua marca e publique com mais velocidade.</p><span className="studio-drag-note">Arraste ou use as setas para navegar</span></div>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="studio-carousel">
              <CarouselContent className="studio-carousel-track">
                {studioItems.map((item, index) => (
                  <CarouselItem className="studio-carousel-slide" key={item.title}>
                    <article className="studio-product-card">
                      <div className="studio-product-visual"><img src={item.image} alt={item.alt} /><span>0{index + 1} / 03</span><b>{item.marker}</b></div>
                      <div className="studio-product-info">
                        <div><span className="eyebrow">ROJEX Studio / {item.marker}</span><h3>{item.title}</h3><p>{item.text}</p></div>
                        <div className="studio-product-bottom"><span className="studio-workflow">ASSET <i>→</i> ADAPTAR <i>→</i> PUBLICAR</span><strong>{item.price}</strong><a href={item.purchaseUrl || whatsappLink(`Olá, quero ativar e conhecer o produto "${item.title}" do ROJEX Studio.`)} target="_blank" rel="noreferrer" onClick={() => { if (!item.purchaseUrl) trackWhatsAppConversion({ cta: `studio_${item.marker.toLowerCase()}`, area: "studio", intent: "ativar_produto" }); }}>{item.purchaseUrl ? "Abrir checkout" : "Solicitar ativação"} <ArrowUpRight size={16} /></a><span className={item.purchaseUrl ? "activation-state activation-state--ready" : "activation-state"}><i /> {item.purchaseUrl ? "checkout ativo" : "checkout aguardando ativação"}</span></div>
                      </div>
                    </article>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="studio-carousel-controls"><CarouselPrevious aria-label="Produto anterior" /><CarouselNext aria-label="Próximo produto" /></div>
            </Carousel>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="section-shell faq-layout">
            <div className="faq-intro">
              <SectionLabel index="FAQ">Antes de ativar</SectionLabel>
              <h2>Perguntas diretas para decisões mais claras.</h2>
              <p>Produtos, sistemas, cloud e briefing explicados sem respostas genéricas. Se o seu cenário pedir outro caminho, o WhatsApp continua aberto para uma conversa contextual.</p>
              <a href={whatsappLink("Olá, tenho uma dúvida sobre os serviços e produtos da ROJEX.")} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "faq_contact", area: "faq", intent: "duvida" })}>Perguntar pelo WhatsApp <ArrowUpRight size={16} /></a>
            </div>
            <Accordion type="single" collapsible className="faq-accordion">
              {faqItems.map((item, index) => (
                <AccordionItem value={`faq-${index + 1}`} key={item.question} className="faq-item">
                  <AccordionTrigger className="faq-trigger"><span>0{index + 1}</span>{item.question}</AccordionTrigger>
                  <AccordionContent className="faq-answer"><p>{item.answer}</p></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="testimonials-section" id="depoimentos">
          <div className="section-shell testimonials-layout">
            <div className="testimonials-head">
              <SectionLabel index="VOZES">Clientes em primeiro plano</SectionLabel>
              <h2>Histórias reais entram aqui com autorização.</h2>
              <p>A ROJEX não publica avaliações, notas ou fotos fictícias. Assim que um cliente autorizar o uso de seu relato, esta área passa a mostrar o projeto, o contexto e a perspectiva verdadeira de quem opera.</p>
            </div>
            <div className="testimonials-empty" role="status">
              <div className="testimonials-empty-mark"><span>RX</span><i /><i /><i /></div>
              <p className="eyebrow">RELATOS VERIFICADOS / EM PREPARAÇÃO</p>
              <h3>Quer compartilhar sua experiência com a ROJEX?</h3>
              <p>Envie seu relato, a autorização de uso e uma foto institucional caso deseje incluí-la. A publicação acontece somente após sua aprovação.</p>
              <a href={whatsappLink("Olá, quero autorizar um relato de cliente para a seção de depoimentos da ROJEX.")} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "testimonials_contribution", area: "depoimentos", intent: "autorizar_relato" })}>Enviar um relato autorizado <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="custom-section" id="projetos">
          <div className="custom-line" aria-hidden="true" />
          <div className="section-shell custom-layout">
            <div className="custom-index"><span>04</span><p>Projetos<br />sob medida</p></div>
            <div className="custom-main">
              <h2>Existe uma solução certa quando ela começa pela pergunta certa.</h2>
              <p>Plataformas exclusivas, personalizações e experiências digitais que não cabem em uma solução de prateleira. A ROJEX combina estratégia, interface e tecnologia para desenhar o próximo passo.</p>
              <a className="button button--light" href={whatsappLink("Olá, quero conversar sobre um projeto digital sob medida com a ROJEX.")} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "custom_project", area: "projetos_sob_medida", intent: "projeto_sob_medida" })}>Iniciar uma conversa <MoveRight size={18} /></a>
            </div>
            <div className="custom-steps">
              <div><span>01</span><p>Entender o cenário</p></div>
              <div><span>02</span><p>Desenhar a solução</p></div>
              <div><span>03</span><p>Construir com critério</p></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="section-shell contact-card">
            <div className="contact-top">
              <div className="contact-brand"><img src={logoUrl} alt="ROJEX" /><span>PRÓXIMO PASSO</span></div>
              <div className="contact-message"><p className="eyebrow">Briefing direcionado</p><h2>Conte o cenário. Nós mapeamos o próximo núcleo.</h2></div>
              <div className="contact-action"><p>Organize as informações essenciais e envie tudo para o atendimento ROJEX em uma mensagem estruturada.</p><small><MessageCircle size={13} /> +55 (41) 99108-0293</small></div>
            </div>
            <Form {...briefingForm}>
              <form className="briefing-form" onSubmit={sendBriefingToWhatsApp}>
                <div className="briefing-form-head"><div><span>RX / BRIEFING</span><p>Campos com <b>*</b> ajudam a direcionar a conversa inicial.</p></div><span className="briefing-form-status"><i /> rota: WhatsApp</span></div>
                <div className="briefing-grid">
                  <FormField control={briefingForm.control} name="name" rules={{ required: "Informe seu nome para enviar o briefing." }} render={({ field }) => <FormItem><FormLabel>Seu nome *</FormLabel><FormControl><Input className="briefing-input" placeholder="Como podemos chamar você?" {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="company" render={({ field }) => <FormItem><FormLabel>Empresa</FormLabel><FormControl><Input className="briefing-input" placeholder="Nome do negócio" {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="email" rules={{ pattern: { value: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Informe um e-mail válido ou deixe o campo em branco." } }} render={({ field }) => <FormItem><FormLabel>E-mail</FormLabel><FormControl><Input type="email" className="briefing-input" placeholder="voce@empresa.com" {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="projectType" rules={{ required: "Selecione o núcleo de interesse." }} render={({ field }) => <FormItem><FormLabel>O que você precisa? *</FormLabel><Select value={field.value || undefined} onValueChange={field.onChange}><FormControl><SelectTrigger className="briefing-select"><SelectValue placeholder="Escolha um núcleo" /></SelectTrigger></FormControl><SelectContent className="briefing-popover"><SelectItem value="Software / SaaS">Software / SaaS</SelectItem><SelectItem value="Cloud / Hospedagem">Cloud / Hospedagem</SelectItem><SelectItem value="ROJEX Studio">ROJEX Studio</SelectItem><SelectItem value="Projeto sob medida">Projeto sob medida</SelectItem><SelectItem value="Outro cenário">Outro cenário</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="stage" render={({ field }) => <FormItem><FormLabel>Em que estágio está?</FormLabel><Select value={field.value || undefined} onValueChange={field.onChange}><FormControl><SelectTrigger className="briefing-select"><SelectValue placeholder="Selecione o estágio" /></SelectTrigger></FormControl><SelectContent className="briefing-popover"><SelectItem value="Tenho uma ideia em validação">Tenho uma ideia em validação</SelectItem><SelectItem value="Já opero e quero evoluir">Já opero e quero evoluir</SelectItem><SelectItem value="Quero migrar ou reorganizar">Quero migrar ou reorganizar</SelectItem><SelectItem value="Preciso publicar rápido">Preciso publicar rápido</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="timeline" render={({ field }) => <FormItem><FormLabel>Prazo desejado</FormLabel><Select value={field.value || undefined} onValueChange={field.onChange}><FormControl><SelectTrigger className="briefing-select"><SelectValue placeholder="Selecione uma janela" /></SelectTrigger></FormControl><SelectContent className="briefing-popover"><SelectItem value="Quero começar agora">Quero começar agora</SelectItem><SelectItem value="Dentro de 30 dias">Dentro de 30 dias</SelectItem><SelectItem value="Nos próximos 3 meses">Nos próximos 3 meses</SelectItem><SelectItem value="Ainda estou planejando">Ainda estou planejando</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="budget" render={({ field }) => <FormItem><FormLabel>Faixa de investimento</FormLabel><Select value={field.value || undefined} onValueChange={field.onChange}><FormControl><SelectTrigger className="briefing-select"><SelectValue placeholder="Selecione uma faixa" /></SelectTrigger></FormControl><SelectContent className="briefing-popover"><SelectItem value="Ainda não defini">Ainda não defini</SelectItem><SelectItem value="Até R$ 1.000">Até R$ 1.000</SelectItem><SelectItem value="De R$ 1.000 a R$ 5.000">De R$ 1.000 a R$ 5.000</SelectItem><SelectItem value="Acima de R$ 5.000">Acima de R$ 5.000</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="goal" rules={{ required: "Descreva o principal objetivo do projeto." }} render={({ field }) => <FormItem className="briefing-field--wide"><FormLabel>Objetivo principal *</FormLabel><FormControl><Textarea className="briefing-textarea" placeholder="Qual resultado você quer destravar para o seu negócio?" {...field} /></FormControl><FormMessage /></FormItem>} />
                  <FormField control={briefingForm.control} name="notes" render={({ field }) => <FormItem className="briefing-field--wide"><FormLabel>Contexto adicional</FormLabel><FormControl><Textarea className="briefing-textarea" placeholder="Inclua links, referências ou detalhes que ajudem a entender o cenário." {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                <div className="briefing-submit-row"><p>Ao avançar, o briefing será aberto no seu WhatsApp com os campos preenchidos.</p><Button type="submit" className="briefing-submit">Enviar briefing ao WhatsApp <ArrowUpRight size={17} /></Button></div>
              </form>
            </Form>
          </div>
        </section>
      </main>

      <a className="whatsapp-float" href={whatsappLink("Olá, quero falar com a ROJEX.")} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "floating_whatsapp", area: "flutuante", intent: "contato_geral" })} aria-label="Falar com a ROJEX pelo WhatsApp">
        <MessageCircle size={23} /><span>WhatsApp</span>
      </a>

      <Dialog open={selectedPreview !== null} onOpenChange={(open) => !open && setSelectedPreview(null)}>
        <DialogContent className="preview-dialog" showCloseButton>
          <DialogHeader className="preview-dialog-header">
            <span className="eyebrow"><span className="preview-live-dot" /> Prévia interativa</span>
            <DialogTitle>{previewTitle}</DialogTitle>
            <DialogDescription>{previewDescription}</DialogDescription>
          </DialogHeader>
          <div className="preview-tab-list" role="tablist" aria-label="Áreas da prévia">
            <button type="button" role="tab" aria-selected={previewTab === "visao"} onClick={() => setPreviewTab("visao")}>{isAdvocaciaPreview ? "Processos" : "Pedidos"}</button>
            <button type="button" role="tab" aria-selected={previewTab === "fluxo"} onClick={() => setPreviewTab("fluxo")}>{isAdvocaciaPreview ? "Prazos" : "Cardápio"}</button>
          </div>
          <div className={isAdvocaciaPreview ? "preview-workspace preview-workspace--law" : "preview-workspace preview-workspace--food"}>
            <aside className="preview-sidebar"><div className="preview-mark">RX</div><span className="preview-sidebar-active"><Monitor size={15} /></span><span><Layers3 size={15} /></span><span><Activity size={15} /></span></aside>
            <div className="preview-main">
              <div className="preview-toolbar"><div><span>{isAdvocaciaPreview ? "Central jurídica" : "Central de pedidos"}</span><strong>{previewTab === "visao" ? "Visão geral" : isAdvocaciaPreview ? "Agenda de prazos" : "Cardápio digital"}</strong></div><span className="preview-status"><i /> ao vivo</span></div>
              {previewTab === "visao" ? (
                <>
                  <div className="preview-stats"><div><span>{isAdvocaciaPreview ? "Processos ativos" : "Pedidos hoje"}</span><b>{isAdvocaciaPreview ? "128" : "46"}</b><em>+12%</em></div><div><span>{isAdvocaciaPreview ? "Prazos na semana" : "Em preparo"}</span><b>{isAdvocaciaPreview ? "08" : "11"}</b><em>em dia</em></div><div><span>{isAdvocaciaPreview ? "Clientes" : "Ticket médio"}</span><b>{isAdvocaciaPreview ? "84" : "R$ 42"}</b><em>estável</em></div></div>
                  <div className="preview-list"><div className="preview-list-head"><span>{isAdvocaciaPreview ? "Movimentações recentes" : "Fila de pedidos"}</span><button type="button">Ver painel</button></div>{["Atualização concluída", "Aguardando confirmação", "Fluxo em acompanhamento"].map((label, index) => <div className="preview-row" key={label}><i /><span>{isAdvocaciaPreview ? `Processo #10${index + 2}` : `Pedido #20${index + 3}`}</span><b>{label}</b><em>{index + 2} min</em></div>)}</div>
                </>
              ) : (
                <div className="preview-flow-view">{isAdvocaciaPreview ? <><div className="deadline-card deadline-card--alert"><span>Hoje · 15:30</span><strong>Revisar contestação</strong><p>Processo #1082 · Cliente acompanhado</p></div><div className="deadline-card"><span>Amanhã · 10:00</span><strong>Enviar atualização</strong><p>Processo #1047 · Próxima ação registrada</p></div><div className="deadline-card"><span>Sex · 14:00</span><strong>Reunião de estratégia</strong><p>Conta empresarial · 3 participantes</p></div></> : <><div className="menu-item"><span>Hambúrguer artesanal</span><b>R$ 29,90</b><em>Ativo</em></div><div className="menu-item"><span>Combo executivo</span><b>R$ 39,90</b><em>Ativo</em></div><div className="menu-item"><span>Suco natural</span><b>R$ 9,90</b><em>Ativo</em></div></>}</div>
              )}
            </div>
          </div>
          <div className="preview-dialog-foot"><span>Esta é uma demonstração navegável da experiência.</span><a href={whatsappLink(`Olá, quero conhecer a demonstração do ${previewTitle}.`)} target="_blank" rel="noreferrer" onClick={() => trackWhatsAppConversion({ cta: "demo_schedule", area: "previa_interativa", intent: previewTitle })}>Agendar apresentação <ArrowUpRight size={15} /></a></div>
        </DialogContent>
      </Dialog>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="footer-logo" href="#inicio"><img src={logoUrl} alt="ROJEX" /></a>
          <p>Soluções digitais, tecnologia cloud e design para negócios que querem avançar com mais clareza.</p>
          <a className="footer-top-link" href="#inicio">Subir <ChevronDown size={17} /></a>
        </div>
        <section className="footer-newsletter" aria-labelledby="newsletter-title">
          <div>
            <span className="footer-newsletter-index">RX / SINAL</span>
            <h2 id="newsletter-title">Receba os próximos movimentos.</h2>
            <p>Atualizações sobre produtos digitais, sistemas e infraestrutura da ROJEX.</p>
          </div>
          <form className="newsletter-form" onSubmit={submitNewsletter}>
            <label htmlFor="newsletter-email">Seu e-mail</label>
            <div className="newsletter-input-row">
              <Input id="newsletter-email" type="email" required autoComplete="email" placeholder="voce@empresa.com" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} />
              <Button type="submit" className="newsletter-submit" disabled={newsletterMutation.isPending}>{newsletterMutation.isPending ? "Enviando" : "Entrar na lista"} <ArrowUpRight size={16} /></Button>
            </div>
            <label className="newsletter-consent"><input type="checkbox" checked={newsletterConsent} onChange={(event) => setNewsletterConsent(event.target.checked)} /> <span>Concordo com o uso do meu e-mail para receber comunicações da ROJEX, conforme a <a href="/privacidade">política de privacidade</a>.</span></label>
            {newsletterError && <p className="newsletter-error" role="alert">{newsletterError}</p>}
          </form>
        </section>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ROJEX. Todos os direitos reservados.</span><span>Software · Cloud · Studio · Custom</span><a className="footer-privacy" href="/privacidade">Política de privacidade</a></div>
      </footer>
    </div>
  );
}
