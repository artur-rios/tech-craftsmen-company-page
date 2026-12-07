import type { Dictionary } from "./en";

/** The site's Brazilian Portuguese text: the same keys as en.ts. */
export const ptBr: Dictionary = {
  meta: {
    title: "Tech Craftsmen Company | Software sob medida, nuvem e DevOps",
    description:
      "A Tech Craftsmen Company desenvolve software sob medida e oferece consultoria em nuvem, DevOps e projetos de software sob demanda.",
    servicesTitle: "Serviços",
    servicesDescription:
      "Desenvolvimento de software sob medida, consultoria em nuvem, DevOps e projetos de software sob demanda, adaptados às necessidades do seu negócio.",
    aboutTitle: "Sobre",
    aboutDescription: "Conheça a {company}: nossa missão e as pessoas por trás dela.",
    contactTitle: "Contato",
    contactDescription: "Fale com a {company}. Vamos conversar sobre o seu projeto.",
  },
  nav: {
    home: "Início",
    services: "Serviços",
    about: "Sobre",
    contact: "Contato",
    getInTouch: "Fale conosco",
    toggleMenu: "Abrir ou fechar o menu",
    toggleTheme: "Alternar entre tema claro e escuro",
    otherLanguage: "English",
    otherLanguageShort: "EN",
    otherLanguageLabel: "Read in English",
  },
  hero: {
    tagline: "Software feito com precisão. Infraestrutura construída para durar.",
    body: "Tratamos software como um ofício. Do software sob medida que resolve o seu problema à consultoria em nuvem, DevOps e projetos sob demanda, construímos sistemas confiáveis, fáceis de manter e prontos para evoluir com o seu negócio.",
    primary: "Fale conosco",
    secondary: "Nossos serviços",
  },
  home: {
    whatWeDoTitle: "O que fazemos",
    whatWeDoDescription:
      "Software sob medida para o problema que você trouxer, consultoria em nuvem, DevOps e projetos de software sob demanda.",
    saasTitle: "SaaS",
    saasDescription: "Produtos próprios, oferecidos como serviço.",
    whyTitle: "Por que nos escolher",
    whyDescription:
      "Não escrevemos apenas código. Construímos parcerias duradouras, baseadas em excelência técnica.",
    features: [
      {
        title: "Engenharia como ofício",
        description:
          "Tratamos cada projeto como um ofício. Código limpo, testes completos e uma arquitetura bem pensada são inegociáveis.",
      },
      {
        title: "Parceria com o cliente",
        description:
          "Trabalhamos como parte do seu time. Comunicação clara, transparência e responsabilidade compartilhada pelos resultados.",
      },
      {
        title: "Abordagem pragmática",
        description:
          "Escolhemos a ferramenta certa para cada trabalho. Nada de modismos — apenas soluções que funcionam no mundo real.",
      },
    ],
  },
  saas: {
    comingSoon: "Em breve",
    visit: "Acessar {name}",
    projects: {
      "saas-1": { name: "Produto 1", description: "Detalhes em breve." },
      "saas-2": { name: "Produto 2", description: "Detalhes em breve." },
      "saas-3": { name: "Produto 3", description: "Detalhes em breve." },
    },
  },
  cta: {
    title: "Pronto para construir algo grande?",
    description: "Vamos conversar sobre o seu projeto e encontrar a solução certa para o seu time.",
    button: "Comece uma conversa",
  },
  services: {
    title: "Nossos serviços",
    description:
      "Serviços de tecnologia de ponta a ponta — da concepção à produção, e tudo o que há no meio.",
    whatWeOffer: "O que oferecemos",
    items: {
      "custom-software": {
        title: "Desenvolvimento de software sob medida",
        description:
          "Software construído em torno do seu problema, seja ele qual for: entendemos o que você precisa e depois projetamos, construímos e operamos a solução com você.",
        details: [
          "Entender o problema antes de escolher a solução",
          "Aplicações web, mobile e desktop",
          "Sistemas back-end, APIs e integrações",
          "Modernização de sistemas existentes",
          "Suporte e evolução após o lançamento",
        ],
      },
      "cloud-consulting": {
        title: "Consultoria em nuvem",
        description:
          "Orientação para rodar seus sistemas na nuvem: arquitetura, migração e custos sob controle.",
        details: [
          "Projeto e revisão de arquitetura em nuvem",
          "Migração de sistemas existentes para a nuvem",
          "Revisão e otimização de custos",
          "Segurança, backups e disponibilidade",
        ],
      },
      devops: {
        title: "DevOps",
        description:
          "Builds, testes e deploys automatizados, para o seu time entregar com frequência e segurança, com o monitoramento para saber que funciona.",
        details: [
          "Pipelines de CI/CD",
          "Deploys em contêineres",
          "Infraestrutura e plataformas auto-hospedadas",
          "Monitoramento, logs e alertas",
        ],
      },
      "on-demand-projects": {
        title: "Projetos de software sob demanda",
        description:
          "Você já tem um projeto definido e precisa que ele seja construído: nós assumimos, de um escopo claro até a entrega.",
        details: [
          "Escopo, cronograma e entregas acordados",
          "Entregas regulares que você pode revisar",
          "Código, testes e documentação entregues a você",
        ],
      },
    },
  },
  about: {
    title: "Sobre a {company}",
    subtitle: "Acreditamos que um ótimo software é feito com cuidado, não apenas com código.",
    missionTitle: "Nossa missão",
    mission: [
      {
        title: "Qualidade em primeiro lugar",
        description:
          "Nunca abrimos mão de testes, revisão de código ou arquitetura. Dívida técnica é uma dívida que nos recusamos a acumular.",
      },
      {
        title: "O sucesso do cliente",
        description:
          "Os seus objetivos são os nossos. Medimos o sucesso pelo valor que entregamos, não pelas horas que cobramos.",
      },
      {
        title: "Evolução contínua",
        description:
          "A tecnologia evolui rápido. Investimos em aprendizado, em código aberto e em estar na vanguarda do nosso ofício.",
      },
    ],
    peopleTitle: "Pessoas",
    peopleIntro: "A {company} é uma iniciativa de Artur Rios.",
    photoAlt: "Foto de {name}",
    people: {
      "artur-rios": {
        role: "Fundador",
        bio: "Engenheiro de software sênior com uma década de experiência construindo sistemas back-end e aplicações full-stack, principalmente com .NET e AWS, no setor financeiro: câmbio, derivativos e pagamentos.",
      },
    },
  },
  contact: {
    title: "Fale conosco",
    subtitle: "Tem um projeto em mente? Vamos conversar sobre como podemos ajudar.",
    infoTitle: "Contato",
    infoText: "Conte-nos sobre o seu projeto pelo formulário, e responderemos no endereço que você informar.",
  },
  form: {
    name: "Nome",
    namePlaceholder: "Seu nome",
    email: "E-mail",
    emailPlaceholder: "voce@empresa.com",
    company: "Empresa (opcional)",
    companyPlaceholder: "Sua empresa",
    message: "Mensagem",
    messagePlaceholder: "Conte-nos sobre o seu projeto...",
    messageDescription:
      "Sua mensagem chega até nós por e-mail, e nossa resposta vai para o endereço que você informar.",
    send: "Enviar mensagem",
    sending: "Enviando...",
    sent: "Sua mensagem foi enviada. Obrigado, responderemos em breve.",
    invalid: "Verifique os campos e tente novamente.",
    rejected: "A verificação falhou. Tente novamente.",
    failed: "Não foi possível enviar a mensagem. Tente novamente mais tarde.",
    unavailable: "O formulário de contato não está disponível no momento. Tente novamente mais tarde.",
    failedWriteTo: "Não foi possível enviar a mensagem por aqui. Escreva para ",
    writeTo: "Escreva para ",
    errors: {
      nameTooShort: "O nome deve ter pelo menos {min} caracteres",
      tooLong: "Use no máximo {max} caracteres",
      oneLine: "Use uma única linha",
      email: "Informe um endereço de e-mail válido",
      messageTooShort: "A mensagem deve ter pelo menos {min} caracteres",
    },
  },
  footer: {
    quickLinks: "Links rápidos",
    contact: "Contato",
    contactText: "Tem um projeto em mente? Conte-nos sobre ele.",
    contactLink: "Envie uma mensagem",
    license: "Artur Rios Attribution License",
  },
  notFound: {
    title: "Página não encontrada",
    text: "A página que você procura não existe ou mudou de endereço.",
    back: "Voltar para o início",
  },
};
