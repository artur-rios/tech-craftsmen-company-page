/**
 * The site's English text. pt-br.ts has the same keys (its type is this one's), so a text added here must be
 * translated there too or the build fails. {name}-style placeholders are filled in with format().
 */
export const en = {
  meta: {
    title: "Tech Craftsmen Company | Custom Software, Cloud & DevOps",
    description:
      "Tech Craftsmen Company delivers custom software development, cloud consulting, DevOps and software projects on demand.",
    servicesTitle: "Services",
    servicesDescription:
      "Custom software development, cloud consulting, DevOps and software projects on demand, tailored to your business needs.",
    aboutTitle: "About",
    aboutDescription: "Learn about {company}: our mission and the people behind it.",
    contactTitle: "Contact",
    contactDescription: "Get in touch with {company}. Let's discuss your project.",
  },
  nav: {
    home: "Home",
    services: "Services",
    about: "About",
    contact: "Contact",
    getInTouch: "Get in Touch",
    toggleMenu: "Toggle menu",
    toggleTheme: "Switch between light and dark theme",
    /** The link to the other language, written in that language. */
    otherLanguage: "Português",
    otherLanguageShort: "PT",
    otherLanguageLabel: "Ler em português",
  },
  hero: {
    tagline: "Software crafted with precision. Infrastructure built to last.",
    body: "We treat software as a craft. From custom software that solves your problem to cloud consulting, DevOps and projects on demand, we build systems that are reliable, maintainable, and built to evolve with your business.",
    primary: "Get in Touch",
    secondary: "Our Services",
  },
  home: {
    whatWeDoTitle: "What We Do",
    whatWeDoDescription:
      "Custom software for whatever problem you bring us, cloud consulting, DevOps, and software projects on demand.",
    saasTitle: "SaaS",
    saasDescription: "Products of our own, offered as a service.",
    whyTitle: "Why Choose Us",
    whyDescription:
      "We don't just write code. We build lasting partnerships grounded in technical excellence.",
    features: [
      {
        title: "Engineering Craftsmanship",
        description:
          "We treat every project as a craft. Clean code, thorough testing, and thoughtful architecture are non-negotiable.",
      },
      {
        title: "Client Partnership",
        description:
          "We embed ourselves in your team. Clear communication, transparency, and shared ownership of outcomes.",
      },
      {
        title: "Pragmatic Approach",
        description:
          "We pick the right tool for the job. No hype-driven development — just solutions that work in the real world.",
      },
    ],
  },
  saas: {
    comingSoon: "Coming soon",
    visit: "Visit {name}",
    /** One entry per project in src/lib/data/saas.ts, by its id. */
    projects: {
      "saas-1": { name: "Product 1", description: "Details coming soon." },
      "saas-2": { name: "Product 2", description: "Details coming soon." },
      "saas-3": { name: "Product 3", description: "Details coming soon." },
    },
  },
  cta: {
    title: "Ready to Build Something Great?",
    description: "Let's discuss your project and find the right solution for your team.",
    button: "Start a Conversation",
  },
  services: {
    title: "Our Services",
    description:
      "End-to-end technology services — from concept to production, and everything in between.",
    whatWeOffer: "What We Offer",
    /** One entry per service in src/lib/data/services.ts, by its id. */
    items: {
      "custom-software": {
        title: "Custom Software Development",
        description:
          "Software built around your problem, whatever it is: we work out what you need, then design, build and run the solution with you.",
        details: [
          "Understanding the problem before choosing the solution",
          "Web, mobile and desktop applications",
          "Back-end systems, APIs and integrations",
          "Modernization of existing systems",
          "Support and evolution after launch",
        ],
      },
      "cloud-consulting": {
        title: "Cloud Consulting",
        description:
          "Advice on running your systems in the cloud: architecture, migration and keeping costs under control.",
        details: [
          "Cloud architecture design and review",
          "Migration of existing systems to the cloud",
          "Cost review and optimization",
          "Security, backups and availability",
        ],
      },
      devops: {
        title: "DevOps",
        description:
          "Automated builds, tests and deployments, so your team ships often and safely, with the monitoring to know it works.",
        details: [
          "CI/CD pipelines",
          "Containerized deployments",
          "Self-hosted infrastructure and platforms",
          "Monitoring, logging and alerting",
        ],
      },
      "on-demand-projects": {
        title: "Software Projects on Demand",
        description:
          "You have a project already defined and need it built: we take it on, from a clear scope to delivery.",
        details: [
          "Agreed scope, schedule and deliverables",
          "Regular deliveries you can review",
          "Code, tests and documentation handed over to you",
        ],
      },
    },
  },
  about: {
    title: "About {company}",
    subtitle: "We believe great software is built with care, not just code.",
    missionTitle: "Our Mission",
    mission: [
      {
        title: "Quality First",
        description:
          "We never compromise on testing, code review, or architecture. Technical debt is debt we refuse to accumulate.",
      },
      {
        title: "Client Success",
        description:
          "Your goals are our goals. We measure success by the value we deliver, not the hours we bill.",
      },
      {
        title: "Continuous Growth",
        description:
          "Technology evolves fast. We invest in learning, open source, and staying at the forefront of our craft.",
      },
    ],
    peopleTitle: "People",
    peopleIntro: "{company} is an initiative by Artur Rios.",
    photoAlt: "Photo of {name}",
    /** One entry per person in src/lib/data/people.ts, by their id. */
    people: {
      "artur-rios": {
        role: "Founder",
        bio: "Senior software engineer with a decade of experience building back-end systems and full-stack applications, mostly with .NET and AWS, in the financial sector: foreign exchange, derivatives and payments.",
      },
    },
  },
  contact: {
    title: "Get in Touch",
    subtitle: "Have a project in mind? Let's talk about how we can help.",
    infoTitle: "Contact Info",
    infoText: "Tell us about your project with the form, and we'll reply to the address you give.",
  },
  form: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    company: "Company (optional)",
    companyPlaceholder: "Your company",
    message: "Message",
    messagePlaceholder: "Tell us about your project...",
    messageDescription:
      "Your message is sent to us by email, and our reply goes to the address you give.",
    send: "Send Message",
    sending: "Sending...",
    sent: "Your message has been sent. Thank you, we'll get back to you soon.",
    invalid: "Please check the fields and try again.",
    rejected: "The verification failed. Please try again.",
    failed: "The message could not be sent. Please try again later.",
    unavailable: "The contact form is not available right now. Please try again later.",
    failedWriteTo: "The message could not be sent from here. Please write to ",
    writeTo: "Write to us at ",
    errors: {
      nameTooShort: "Name must be at least {min} characters",
      tooLong: "Use at most {max} characters",
      oneLine: "Use a single line",
      email: "Please enter a valid email address",
      messageTooShort: "Message must be at least {min} characters",
    },
  },
  footer: {
    quickLinks: "Quick Links",
    contact: "Contact",
    contactText: "Have a project in mind? Tell us about it.",
    contactLink: "Send us a message",
    license: "Artur Rios Attribution License",
  },
  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
    back: "Back to the home page",
  },
};

export type Dictionary = typeof en;
