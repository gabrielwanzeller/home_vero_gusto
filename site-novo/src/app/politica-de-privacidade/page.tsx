import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SeoPage } from '@/components/seo-page'
import { business, contactWhatsappUrl } from '@/lib/business'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata(
  '/politica-de-privacidade',
  'Política de privacidade',
  'Saiba como a Vero Gusto trata os dados de quem visita o site e solicita orçamento, conforme a Lei Geral de Proteção de Dados (LGPD).',
)

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: 'Quem somos',
    body: <p>Este site pertence à {business.name}, inscrita no CNPJ {business.cnpj}, responsável pelo tratamento dos dados descritos nesta política. O contato com a empresa é feito pelo WhatsApp {business.phone}.</p>,
  },
  {
    title: 'Dados que você nos envia',
    body: <>
      <p>Ao pedir um orçamento, você informa a data do evento, a quantidade de convidados, o local e o tipo de evento. O site não armazena esses dados: eles são usados apenas para montar a mensagem que você envia pelo WhatsApp.</p>
      <p>Na conversa pelo WhatsApp, recebemos seu nome de exibição, seu número de telefone e as informações que você escolher compartilhar. Usamos esses dados para responder ao seu pedido, elaborar a proposta, formalizar o contrato e prestar o serviço contratado.</p>
    </>,
  },
  {
    title: 'Dados coletados automaticamente',
    body: <>
      <p>Usamos o Google Tag Manager para medir o uso do site e o desempenho de anúncios. Por meio dele, ferramentas do Google, como o Google Analytics e o Google Ads, podem usar cookies e identificadores para registrar páginas visitadas, cliques em botões de contato, o tipo de dispositivo e a origem da visita, por exemplo um anúncio.</p>
      <p>Essas informações são usadas de forma agregada para entender quais páginas e anúncios ajudam os visitantes a encontrar o serviço, e para mostrar anúncios da {business.name} a quem já visitou o site.</p>
      <p>Você pode bloquear ou apagar cookies nas configurações do navegador e gerenciar a personalização de anúncios em <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline underline-offset-4">adssettings.google.com</a>. Saiba mais sobre como o Google usa dados em <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="font-bold text-primary underline underline-offset-4">policies.google.com</a>.</p>
    </>,
  },
  {
    title: 'Conteúdos de terceiros',
    body: <p>Os vídeos e o mapa do site são fornecidos por serviços de terceiros e só são carregados quando você clica neles. A partir desse momento, o serviço que exibe o conteúdo pode coletar dados de acordo com a própria política de privacidade.</p>,
  },
  {
    title: 'Compartilhamento',
    body: <p>Não vendemos dados pessoais. Os dados podem ser tratados pelos fornecedores citados nesta política (como Google e WhatsApp) para viabilizar o funcionamento do site e a comunicação, e podem ser informados a autoridades quando a lei exigir.</p>,
  },
  {
    title: 'Por quanto tempo guardamos',
    body: <p>Mantemos as conversas e os dados de contratação pelo tempo necessário para atender ao seu pedido, cumprir o contrato e as obrigações legais. Os dados de medição seguem os prazos de retenção configurados nas ferramentas do Google.</p>,
  },
  {
    title: 'Seus direitos',
    body: <p>Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir a confirmação do tratamento, o acesso, a correção, a anonimização ou a eliminação dos seus dados, além de informações sobre o compartilhamento. Para isso, fale com a gente pelo <a href={contactWhatsappUrl} target="_blank" rel="noopener noreferrer" data-placement="privacy" className="font-bold text-primary underline underline-offset-4">WhatsApp</a>.</p>,
  },
  {
    title: 'Atualizações',
    body: <p>Esta política pode ser atualizada para refletir mudanças no site ou na legislação. A versão em vigor é sempre a publicada nesta página.</p>,
  },
]

export default function PoliticaDePrivacidadePage() {
  return <div className="min-h-screen bg-background">
    <Header solid />
    <main id="conteudo" className="pt-32 pb-20">
      <SeoPage path="/politica-de-privacidade" name="Política de privacidade" />
      <article className="container mx-auto px-4 md:px-6 max-w-3xl space-y-10">
        <header className="space-y-4">
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase text-primary">Política de privacidade</h1>
          <p className="text-muted-foreground">Última atualização: dezembro de 2026.</p>
        </header>
        {sections.map(section => (
          <section key={section.title} className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <h2 className="font-display text-3xl font-bold uppercase text-foreground">{section.title}</h2>
            {section.body}
          </section>
        ))}
        <p className="text-lg"><Link href="/" className="font-bold text-primary underline underline-offset-4">Voltar para o início</Link></p>
      </article>
    </main>
    <Footer />
  </div>
}
