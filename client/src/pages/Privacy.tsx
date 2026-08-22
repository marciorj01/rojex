/* Direção visual: Núcleo Operacional — transparência editorial em azul-noturno, grades técnicas e hierarquia de leitura direta. */
import "../rojex-refinements.css";
import { ArrowLeft, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";

const logoUrl = "/manus-storage/rojex-logo_e0798b3a.webp";
const privacyWhatsApp = "https://wa.me/5541991080293?text=Ol%C3%A1%2C%20tenho%20uma%20solicita%C3%A7%C3%A3o%20sobre%20privacidade%20e%20dados%20pessoais.";

export default function Privacy() {
  return (
    <div className="privacy-page">
      <header className="privacy-header">
        <a href="/" className="privacy-brand" aria-label="ROJEX, voltar ao início"><img src={logoUrl} alt="ROJEX" /></a>
        <a className="privacy-back" href="/"><ArrowLeft size={16} /> Voltar ao site</a>
      </header>
      <main className="privacy-main">
        <section className="privacy-hero">
          <span className="privacy-kicker"><ShieldCheck size={15} /> TRANSPARÊNCIA / DADOS</span>
          <p className="privacy-index">PRIVACIDADE<br />2026</p>
          <h1>Política de privacidade.</h1>
          <p>Este documento explica como a ROJEX trata as informações compartilhadas no site e nos canais de contato. Última atualização: <strong>22 de agosto de 2026</strong>.</p>
          <div className="privacy-draft-note"><i /> Rascunho operacional: antes da publicação definitiva, complemente a identificação empresarial, CNPJ e endereço do controlador.</div>
        </section>

        <section className="privacy-content" aria-label="Conteúdo da política de privacidade">
          <article><span>01</span><div><h2>Quem é responsável pelo tratamento</h2><p>A ROJEX — Soluções Digitais é responsável pela operação deste site e pelos contatos iniciados por seus formulários e botões de atendimento. Como razão social, CNPJ e endereço não foram fornecidos para este projeto, esses dados devem ser incluídos nesta política antes da sua publicação definitiva.</p></div></article>
          <article><span>02</span><div><h2>Informações que podem ser tratadas</h2><p>Ao preencher o briefing, você decide compartilhar nome, empresa, e-mail, objetivo e outras informações do projeto. O site também pode registrar dados técnicos de navegação e eventos de interação necessários para compreender o desempenho das páginas e dos CTAs.</p></div></article>
          <article><span>03</span><div><h2>Finalidades</h2><p>As informações enviadas pelo briefing e pelo WhatsApp são utilizadas para compreender a demanda, responder ao contato, avaliar uma possível solução e manter o histórico de atendimento quando necessário. Dados técnicos são utilizados para analisar a navegação e aprimorar a experiência do site.</p></div></article>
          <article><span>04</span><div><h2>Métricas e conversões</h2><p>Os botões de WhatsApp registram eventos de conversão com contexto operacional, como origem do CTA e área do site. Esses eventos não incluem nome, e-mail, telefone, mensagem do briefing ou outro conteúdo pessoal informado pelo visitante.</p></div></article>
          <article><span>05</span><div><h2>Compartilhamento e canais externos</h2><p>Quando você opta por abrir uma conversa, o atendimento é direcionado ao WhatsApp. O tratamento realizado pela plataforma segue as regras do próprio serviço. A ROJEX não deve vender dados pessoais ou compartilhar informações para fins alheios ao atendimento e à operação do site.</p></div></article>
          <article><span>06</span><div><h2>Seus direitos e como falar sobre privacidade</h2><p>Você pode solicitar confirmação de tratamento, correção, atualização ou outras informações relacionadas aos seus dados pessoais. Para iniciar uma solicitação, entre em contato pelo canal abaixo e identifique que se trata de uma questão de privacidade.</p><a href={privacyWhatsApp} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Falar sobre privacidade <ArrowUpRight size={15} /></a></div></article>
          <article><span>07</span><div><h2>Atualizações deste documento</h2><p>Esta política poderá ser atualizada quando houver mudanças nos canais de atendimento, nas ferramentas usadas pelo site ou na forma de tratamento de dados. A versão mais recente ficará disponível nesta página com sua data de atualização.</p></div></article>
        </section>
      </main>
      <footer className="privacy-footer"><span>ROJEX / Núcleo Operacional</span><a href="/">Voltar para soluções <ArrowUpRight size={15} /></a></footer>
    </div>
  );
}
