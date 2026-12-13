import KnowbiHero from '@/public/projects/knowbi-hero.png';
import KnowbiKnowbidex from '@/public/projects/knowbi-knowbidex.png';
import KnowbiPlayer from '@/public/projects/knowbi-player.png';
import KnowbiToday from '@/public/projects/knowbi-today.png';
import KnowbiWeek from '@/public/projects/knowbi-week.png';
import LedgerToday from '@/public/projects/ledger-today.png';
import LedgerMonth from '@/public/projects/ledger-month.png';
import LedgerYears from '@/public/projects/ledger-years.png';
import MyPortfolioV1AboutMe from '@/public/projects/my-portfolio-v1-about-me.png';
import MyPortfolioV1Home from '@/public/projects/my-portfolio-v1-home.png';
import MyPortfolioV1Projects from '@/public/projects/my-portfolio-v1-projects.png';
import MyPortfolioV3Portfolio from '@/public/projects/my-portfolio-v3-portfolio.png';
import MyPortfolioV2Career from '@/public/projects/my-portfolio-v2-career.png';
import ProjectHumankindAvatars from '@/public/projects/project-humankind-avatars.png';
import AiGileRoles from '@/public/projects/ai-gile-roles.png';
import CoverFinanceOfferings from '@/public/projects/cover-finance-offerings.png';
import CoverFinanceStack from '@/public/projects/cover-finance-stack.png';
import MiloV1Brigade from '@/public/projects/milo-v1-brigade.png';
import MiloV2Architecture from '@/public/projects/milo-v2-architecture.png';
import { Project } from '.';
import { DOMAINS, TECHNOLOGIES } from '../constants';

export const PersonalProjects: Project[] = [
  // {
  //   id: 'sorting-visualizer',
  //   title: 'Sorting Algorithm Visualizer',
  //   description:
  //     'Interactive tool illustrating sorting algorithms visually, aiding the understanding of algorithmic processes',
  //   fullDescription: [],
  //   images: [],
  //   date: '',
  //   domains: ['Frontend', 'Data'],
  //   technologies: ['React', 'Javascript', 'TypeScript'],
  //   githubUrl: '',
  //   liveUrl: '',
  //   lessons: [],
  //   achievements: [],
  //   careerExperience: 'Senior Software Engineer @Tech Innovations Inc.',
  // },
  {
    id: 'pocket-chiro',
    title: 'Knowbi',
    description:
      'A daily stretching app: press one button and get a set of movements made for you that day',
    fullDescription: [
      "Chronic pain doesn't take days off — but chiropractors do. My good friend, a practising chiropractor based in Sydney, kept running into the same problem: patients would leave his clinic with a rehab plan, then quietly abandon it the moment they were back on their own.",
      'We started as Pocket Chiro, then became Niggle: a posture, mobility and pain app built around {Chiro Buddy|font-semibold}, a character who kept you accountable between sessions. Within 2 months we had a working app, backend and AI chatbot with {98.5% test coverage|font-semibold text-success}, ready for user testing.',
      "Then, in August 2026, we made the hardest call of the project. We removed the character and the game around it, and narrowed the whole product to one promise: {you never have to decide how to stretch today|font-semibold text-primary}. That promise is {Knowbi|font-semibold text-primary}. You press one button, and an AI puts together a set of movements for you, drawn from a catalogue grounded in my co-founder's clinical expertise. Knowbi is [live on the App Store](https://apps.apple.com/au/app/knowbi-daily-stretches/id6811137539) in Australia.",
      'I own the entire technical side: the {Flutter|font-semibold} app, the {NestJS|font-semibold} backend on PostgreSQL, the AI that builds each set, and the production infrastructure on {AWS|font-semibold}, written in {Terraform|font-semibold} and deployed by GitHub Actions behind a web application firewall. Every change reaches the codebase through its own pull request, planned and reviewed, and both the app and the backend hold {100% line coverage|font-semibold text-success}.',
    ],
    images: [
      KnowbiHero,
      KnowbiToday,
      KnowbiPlayer,
      KnowbiWeek,
      KnowbiKnowbidex,
    ],
    date: 'Oct 2025',
    domains: [
      DOMAINS.MOBILE,
      DOMAINS.BACKEND,
      DOMAINS.DATA,
      DOMAINS.DEVSECOPS,
      DOMAINS.CLOUD_INFRA,
      DOMAINS.AI_POWERED,
    ],
    technologies: [
      TECHNOLOGIES.FLUTTER,
      TECHNOLOGIES.DART,
      TECHNOLOGIES.NEST_JS,
      TECHNOLOGIES.TYPESCRIPT_BACKEND,
      TECHNOLOGIES.PRISMA,
      TECHNOLOGIES.POSTGRESQL,
      TECHNOLOGIES.AWS_CLOUD,
      TECHNOLOGIES.TERRAFORM,
      TECHNOLOGIES.GITHUB_ACTIONS,
      TECHNOLOGIES.CLAUDE_CODE,
      TECHNOLOGIES.GITHUB_COPILOT,
      TECHNOLOGIES.AI_ML,
    ],
    githubUrl: '',
    liveUrl:
      'https://apps.apple.com/au/app/knowbi-daily-stretches/id6811137539',
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 🤝 Domain expertise is a superpower',
      'Building a health app without a clinician would have produced something that looks right but feels wrong. Having my co-founder as the domain expert meant every feature decision had clinical grounding — not just product intuition.',
      '{Find your domain expert early.|font-semibold text-success} The technology is the easy part.',
      '# {Takeaway #2:|text-xl font-semibold} 🧪 Ship fast, test properly',
      'Two months to a fully functioning, user-testable product is aggressive. The only way it worked was to hold the line on test coverage — 98.5% — while moving fast on features.',
      'Cutting corners on testing might save days in the short term, but {a bug in a health app is not just a bug|font-semibold text-destructive}. The discipline forced better decisions throughout.',
      '# {Takeaway #3:|text-xl font-semibold} ✂️ One promise beats many features',
      'The pivot meant deleting work we had already built and shipped. But the product got clearer the moment it promised {one thing|font-semibold text-success}, and every decision since has been easier to make against that one promise.',
    ],
    achievements: [
      '✅ Launched Knowbi on the {App Store|font-semibold text-success} in Australia',
      '✅ Production on {AWS, built in Terraform|font-semibold}: containers, a managed PostgreSQL database and a web application firewall, deployed by GitHub Actions',
      '✅ {100% line coverage|font-semibold text-success} across 8,500+ app tests and 5,800+ backend tests',
      '✅ Delivered the first POC, backend service and AI chatbot within {2 months|font-semibold}',
    ],
    careerExperience: 'Full Stack Developer @Knowbi (Self-Employed)',
  },
  {
    id: 'influencer-marketplace',
    title: 'Influencer Marketplace Platform',
    description:
      'A platform connecting early-stage content creators with brands for authentic promotion and monetization opportunities',
    fullDescription: [
      'I kept seeing the same thing: a creator with a genuinely engaged following — 5,000, 10,000 followers — stuck working full-time because they had no way to turn their audience into income. Brands wanted reach. Creators wanted deals. Nobody had built the bridge that worked for both sides at the HK and Asia level.',
      'So I built it. A platform connecting early-stage content creators with brands for authentic campaigns — with {Xiaohongshu (RED)|font-semibold} as a first-class channel from day one, because ignoring where Asian audiences actually live is just bad product thinking.',
      'Features: campaign marketplace, escrow payment system for secure creator payouts, AI-powered creator-brand matching, a UGC content marketplace, and mass micro-influencer campaign tooling. End-to-end, solo-built, from frontend to backend to cloud infrastructure.',
    ],
    images: [],
    date: 'Aug 2025',
    domains: [
      DOMAINS.WEB,
      DOMAINS.BACKEND,
      DOMAINS.CLOUD_INFRA,
      DOMAINS.DEVSECOPS,
      DOMAINS.DATA,
    ],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.EXPRESS_JS,
      TECHNOLOGIES.TYPESCRIPT_BACKEND,
      TECHNOLOGIES.POSTGRESQL,
      TECHNOLOGIES.AZURE_CLOUD,
      TECHNOLOGIES.GITHUB_ACTIONS,
      TECHNOLOGIES.GITHUB_COPILOT,
    ],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 🌏 Build for where the audience actually is',
      "Western influencer platforms default to Instagram and TikTok. For Asia, that's only half the story. Xiaohongshu alone has hundreds of millions of active users — and most platforms in this space completely ignore it.",
      "{Build for actual behaviour, not assumed behaviour.|font-semibold text-success} The market opportunity isn't always where the loudest conversation is.",
    ],
    achievements: [
      '✅ Built full-stack creator-brand marketplace solo, end-to-end',
      '✅ First-class Xiaohongshu (RED) channel integration for Asia market',
      '✅ Includes escrow payments, AI-powered matching, and mass micro-influencer campaign tooling',
    ],
    careerExperience:
      'Full Stack Developer @Influencer Marketplace (Self-Employed)',
  },
  {
    id: 'ai-gile',
    title: 'AI-Gile Delivery Process',
    description:
      'My personal implementation of an AI-enhanced PDLC — multi-agentic harness engineering on GitHub Copilot or Claude, applied across the full product development lifecycle.',
    fullDescription: [
      'Before [Gen-e2 methodology](https://www.palo-it.com/en/services/gen-e2) had a name, I was already building the thing. AI-Gile is my personal implementation of an AI-enhanced product development lifecycle — a multi-agentic harness architecture that runs on either {GitHub Copilot Agents|font-semibold} or {Claude Code|font-semibold}, orchestrating the full PDLC from requirements through delivery.',
      'The core idea: structured context engineering at every layer. Not just code generation — but how requirements are captured, how tasks are broken down, how reviews happen, and how decisions get made. The model handles execution. The human handles orchestration and judgment.',
      'What started as personal experimentation eventually became the foundation for how I approach AI-powered delivery on client projects. The bottleneck was never the model — {it was always how precisely I could articulate what I wanted|font-semibold text-success}.',
    ],
    images: [AiGileRoles],
    date: 'Mar 2024',
    domains: [DOMAINS.AI_ML, DOMAINS.AI_POWERED],
    technologies: [
      TECHNOLOGIES.GITHUB_COPILOT,
      TECHNOLOGIES.CURSOR,
      TECHNOLOGIES.GEN_E2_METHODOLOGY,
      TECHNOLOGIES.FIGMA,
    ],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      "# {Takeaway #1:|text-xl font-semibold} 🧠 The model isn't the bottleneck",
      "When AI output isn't good enough, the instinct is to blame the model. Almost always, that's wrong. The quality of the output is a direct reflection of the quality of the input — the context, the structure, the instructions.",
      '{Invest in how you talk to the model|font-semibold text-success}, not just which model you use.',
      '# {Takeaway #2:|text-xl font-semibold} 🔁 Personal frameworks compound',
      'Every iteration of AI-Gile fed directly into how I approached the next project. The lessons from Pocket Chiro informed my work on the travel information system. Those lessons informed Gen-E2 training at OOCL.',
      '{Build your frameworks in the open, even if the "open" is just your own next project.|font-semibold text-success}',
    ],
    achievements: [
      '✅ Built multi-agentic harness architecture compatible with GitHub Copilot Agents and Claude Code',
      '✅ Applied and validated across multiple personal and client projects',
      '✅ Became the personal foundation for Gen-e2 methodology R&D at PALO IT',
    ],
    careerExperience: 'My Project',
  },
  {
    id: 'hong-kong-developer-network',
    title: 'HK Developer Network',
    description:
      'A community platform for developers in Hong Kong to share knowledge, experiences, and elevate the tech industry reputation',
    fullDescription: [
      "Hong Kong has an incredibly talented tech community that doesn't always get the spotlight it deserves. We started HK Developer Network to change that — bringing developers together to share knowledge, talk industry trends, and collectively push for a stronger local tech reputation.",
      "I co-host and facilitate the networking sessions. The goal is always real conversations — the kind that actually move people's thinking — not the usual business card shuffle.",
    ],
    images: [],
    date: 'Feb 2025',
    domains: [DOMAINS.OTHERS],
    technologies: [],
    githubUrl: '',
    liveUrl: '',
    lessons: [],
    achievements: [
      '✅ Co-hosting networking events for Hong Kong tech professionals',
      '✅ Building community around knowledge-sharing and local tech industry advocacy',
    ],
    careerExperience: 'Co-Host @HK Developer Network (Co-Organized)',
  },
  {
    id: 'cover-finance',
    title: 'Cover Finance',
    description:
      'A DeFi platform exploring smart contracts, tokenomics, and decentralized financial solutions',
    fullDescription: [
      '{Cover Finance|font-semibold} was a {DeFi platform|font-semibold} I co-founded as a {Founding Member and Frontend Lead|font-semibold text-primary}. We built a decentralised finance platform offering multiple derivative financial products on the Ethereum blockchain.',
      'My focus was the frontend — architecting the React.js application, integrating {Web3.js|font-semibold} and {Ethers.js|font-semibold} for on-chain interactions, and implementing the Solidity smart contract interfaces that powered the product experience. I contributed to both product design and the tokenomics architecture.',
      'We launched during the height of DeFi summer, building fast in a rapidly evolving ecosystem where the rules were being written in real time.',
    ],
    images: [CoverFinanceOfferings, CoverFinanceStack],
    date: 'Dec 2022',
    domains: [DOMAINS.BLOCKCHAIN, DOMAINS.WEB],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.SOLIDITY,
      TECHNOLOGIES.WEB3_JS,
      TECHNOLOGIES.ETHEREUM,
      TECHNOLOGIES.ETHERS_JS,
    ],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      'Building on a public blockchain means your mistakes are permanent and visible — it instilled a discipline around code review and testing I carried forward into every project since',
      "DeFi forced me to think about trust at the protocol level — not just 'what does the UI show' but 'what does the contract guarantee'",
    ],
    achievements: [
      '✅ Co-founded and led frontend development of a {DeFi derivatives platform|font-semibold} on Ethereum',
      '✅ Integrated {Web3.js|font-semibold} and {Ethers.js|font-semibold} for on-chain smart contract interactions',
      '✅ Contributed to product design and tokenomics architecture alongside the founding team',
    ],
    careerExperience:
      'Frontend Lead / Founding Member @Cover Finance (Self-Employed)',
  },
  {
    id: 'project-humankind-nft',
    title: 'Project Humankind NFT',
    description:
      'An NFT collection promoting unity and kindness across all backgrounds with the slogan "Be human, be kind"',
    fullDescription: [
      '{Project Humankind|font-semibold} was an NFT collection built around one idea: {"Be human, be kind"|font-semibold text-primary}. We wanted to use the NFT format for something with a genuine social mission — a collection celebrating unity across all backgrounds.',
      'As {Tech Lead and Co-founder|font-semibold text-primary}, I built the generative art engine — a Python script that randomly combined image layers to produce a unique artwork pool. I also led the technical architecture: deploying {omnichain smart contracts|font-semibold} via [LayerZero Protocol](https://layerzero.network), enabling cross-chain compatibility.',
      'Beyond the contracts, I managed a team of {3 developers and 3 graphic artists|font-semibold}, coordinating across creative and technical workstreams. We grew a Discord community to over {2,000 members|font-semibold text-success}.',
    ],
    images: [ProjectHumankindAvatars],
    date: 'Jun 2022',
    domains: [DOMAINS.BLOCKCHAIN, DOMAINS.WEB],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.SOLIDITY,
      TECHNOLOGIES.WEB3_JS,
      TECHNOLOGIES.IPFS,
      TECHNOLOGIES.LAYERZERO,
      TECHNOLOGIES.PYTHON,
      TECHNOLOGIES.NODE_JS,
      TECHNOLOGIES.AWS_CLOUD,
    ],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      "Coordinating creative and technical people taught me that 'spec' means something very different to a graphic artist than a developer — interface clarity between disciplines matters as much as technical architecture",
      'Shipping a community product in the NFT space meant managing hype, maintaining trust, and staying grounded in what was actually built',
    ],
    achievements: [
      '✅ Built a {generative art engine|font-semibold} that randomly combined image layers to produce a pool of unique artworks',
      '✅ Deployed {omnichain NFT smart contracts|font-semibold} via LayerZero Protocol, enabling cross-chain compatibility',
      '✅ Grew the Discord community to over {2,000 members|font-semibold text-success}',
      '✅ Led a team of {3 developers and 3 graphic artists|font-semibold} across engineering and creative workstreams',
    ],
    careerExperience:
      'Tech Lead / Founding Member @Project Humankind NFT (Self-Employed)',
  },
  {
    id: 'comic-books',
    title: 'Fairy Tales Retold',
    description:
      'A series of comic books teaching fundamental programming concepts to children ages 5-12 through reimagined fairy tales',
    fullDescription: [
      'This was by far one of the most interesting, challenging, and inspiring projects I have worked on.',
      'Basically, I was tutoring some friends for their university classes (although I was not a Computer Science major myself), and I realized that they were struggling to grasp the most fundamental concepts in programming.',
      'After some thinking, I noticed that I see programming as just another {language|font-semibold} to express what it is that you want exactly, but the person you are talking to happens to be a computer, who is extremely logical and literal-minded.',
      'My hypothesis therefore was that if these guys could break that mental barrier of seeing programming as some super complex cryptographic set of symbols, and if they were able to approach it as easy as learning Korean for example, they would be able to understand the concepts much more easily.',
      'So I thought, {what if I could teach programming concepts the same way that we teach children the fundamental concepts of software engineering, by altering simple stories that they are already familiar with?|font-semibold }',
      'Thus, I created a series of comic books that reimagined classic fairy tales, such as Little Red Riding Hood and The Three Little Pigs, to incorporate programming concepts like computational thinking, sequences, variables, loops, conditionals, and so on.',
    ],
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 🥲 Always. Read. The contract. Before. You. Sign.',
      'When I first proposed this idea to a few publishers, they were very interested and wanted to collaborate with me. However, as we started discussing the terms, I realized that they were trying to take advantage of my work by offering me very low royalties and demanding full rights to the content.',
      "Long story short, I no longer have the rights to the content that I was working so hard on, all because I didn't read the contract carefully enough.",
      'But to be completely honest with everyone who is reading this, I would be more than happy to revisit this project again in the future, as I truly believe in its mission and potential impact.',
      'So if you are a publisher or an individual who is interested in collaborating with me on this project, please do not hesitate to reach out!',
    ],
    achievements: [],
    images: [],
    date: '',
    domains: [DOMAINS.OTHERS],
    technologies: [],
    githubUrl: '',
    liveUrl: '',
    careerExperience: 'Author (Almost) @Fairy Tales Retold (Self-Employed)',
  },
  {
    id: 'portfolio-website-v2',
    title: 'My Own Portfolio Website - Version 2.0',
    description:
      'The second iteration of my personal portfolio website, showcasing my projects and skills.',
    fullDescription: [
      'This was the second version of my portfolio website. It was designed and developed entirely by AI, using everything I had learned so far about AI-enhanced development.',
      'Obviously this does not mean I just let AI do all the work for me — I was the {orchestrator|font-semibold}, and GitHub Copilot was the executor. At the time, there were no subagents, no agent skills, no multi-step workflows. Just Copilot, a blank repo, and me.',
      'What made it work was the foundation: {well-structured project documentation, carefully sequenced prompts, and explicit coding instructions|font-semibold text-success}. I treated Copilot like a capable engineer who needed a thorough brief — not a magic button. The quality of the output was a direct reflection of the quality of the input.',
      "It was one of my earliest proofs that AI-enhanced development at scale doesn't require complex tooling. It requires {clear thinking, structured context, and knowing exactly what you want before you start|font-semibold text-success}. The rest follows.",
    ],
    lessons: [],
    achievements: [
      '✅ Designed and developed entirely by AI',
      '✅ Finished refactoring from v1.0 to v2.0 in 20 hours',
    ],
    images: [MyPortfolioV2Career],
    date: 'Oct 2025',
    domains: [DOMAINS.WEB],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.NEXT_JS,
      TECHNOLOGIES.GITHUB_ACTIONS,
      TECHNOLOGIES.GITHUB_COPILOT,
    ],
    githubUrl: 'https://github.com/ollehmichael/ollehmichael.github.io',
    liveUrl: 'https://ollehmichael.github.io',
    careerExperience: 'My Project',
  },
  {
    id: 'milo-v1',
    title: 'MILO v1 — Personal AI Chief of Staff',
    description: '',
    fullDescription: [
      "{MILO v1|font-semibold} — {Mike's Intelligent Life Orchestrator|font-semibold text-primary} — was the first version of my personal AI chief of staff, built on {GitHub Copilot's VS Code agent framework|font-semibold}.",
      'The architecture was a {kitchen hierarchy model|font-semibold text-primary}: MILO sat at the top as Chef de Cuisine, delegating every task to specialized Chefs de Partie — dedicated subagents for Apple Calendar, Notion, context engineering, planning, macOS operations, and Git. MILO never executed directly; it orchestrated.',
      'Memory was managed through a {mind palace|font-semibold} — a structured set of markdown files containing preferences, behavioral rules, and project context — backed by GitHub artifacts. It was the foundation for everything that came next.',
    ],
    images: [MiloV1Brigade],
    date: 'Apr 2025',
    domains: [DOMAINS.AI_POWERED, DOMAINS.OTHERS],
    technologies: [TECHNOLOGIES.GITHUB_COPILOT],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      "The kitchen hierarchy model worked well for delegation but exposed a key limitation: the agent framework couldn't maintain context across sessions — everything had to be re-loaded on every run",
      'Building v1 clarified what I actually needed from a personal AI system, which made v2 architecture decisions obvious',
    ],
    achievements: [
      "✅ Built the first version of a personal AI chief of staff on {GitHub Copilot's VS Code agent framework|font-semibold}",
      '✅ Designed a {kitchen hierarchy orchestration model|font-semibold} with 7 specialized subagents',
      '✅ Established the {mind palace memory architecture|font-semibold} that v2 would build on',
    ],
    careerExperience: 'My Project',
  },
  {
    id: 'milo-v2',
    title: 'MILO v2 — Personal AI Chief of Staff',
    description: '',
    fullDescription: [
      "{MILO v2|font-semibold} — {Mike's Intelligent Life Operator|font-semibold text-primary} — is a complete rebuild of my personal AI chief of staff on {Claude Code|font-semibold}, designed from first principles to fix every limitation v1 exposed.",
      "The memory architecture is a {four-tier system|font-semibold text-primary}: a modular {mind palace|font-semibold}, now {46 rooms|font-semibold} of what is true today; a {SQLite database|font-semibold} holding every session log, lesson and preference signal (over 1,000 sessions since March 2026), with a graduated-confidence system for learning from patterns over time; native cross-session memory; and a {ChromaDB RAG layer|font-semibold} with BM25 hybrid search for surfacing historical context that doesn't fit in a session window.",
      'Integrations run via {MCP servers|font-semibold text-primary} — a custom Notion MCP server, Gmail, Figma, Apple Calendar and Reminders via the ekctl CLI, and GitHub. {41 skills|font-semibold} and a team of {23 specialist agents|font-semibold} run my day: sprint planning and retrospectives on my Notion board, a morning report it builds and deploys, spec-driven development and knowledge-work workflows with research, planning, implementation and review agents, my CV, and even a Wild Rift damage calculator.',
      'MILO even manages a staff member of its own: {PaloWan|font-semibold text-primary}, a GitHub Copilot CLI harness that MILO briefs one phase at a time and reviews at the end. And because memory is only as good as its hygiene, {hooks|font-semibold} guard it: they refuse memory writes that would duplicate history, keep credentials out of every memory file, and catch my most common shell mistakes before they run.',
      'I talk to it from the terminal, or from my phone through Discord. The JARVIS I always wanted.',
    ],
    images: [MiloV2Architecture],
    date: 'Jan 2026',
    domains: [
      DOMAINS.AI_POWERED,
      DOMAINS.BACKEND,
      DOMAINS.DATA,
      DOMAINS.OTHERS,
    ],
    technologies: [
      TECHNOLOGIES.CLAUDE_CODE,
      TECHNOLOGIES.TYPESCRIPT_BACKEND,
      TECHNOLOGIES.PYTHON,
      TECHNOLOGIES.MCP,
      TECHNOLOGIES.SQLITE,
      TECHNOLOGIES.GITHUB_COPILOT,
    ],
    githubUrl: '',
    liveUrl: '',
    lessons: [
      'Context persistence is the hardest problem in personal AI systems — the 4-tier memory architecture exists because no single layer solves it alone',
      'Building your own productivity tool forces a kind of honest self-reflection about how you actually work, not how you think you work',
      'A lesson recorded three times is a defect report — writing the rule down again does not stop the mistake, making it impossible at the machine does. That is why MILO has hooks, not just notes',
    ],
    achievements: [
      '✅ Rebuilt MILO from scratch on {Claude Code|font-semibold} with a {4-tier memory architecture|font-semibold text-primary} — mind palace, SQLite, native memory, and ChromaDB RAG',
      '✅ Implemented {MCP integrations|font-semibold} for Notion, Gmail, Figma, Apple Calendar, and GitHub',
      '✅ Built {41 skills|font-semibold} and {23 specialist agents|font-semibold}, from sprint planning to spec-driven dev/work workflows with parallel agent teams',
      '✅ Manages {PaloWan|font-semibold}, a GitHub Copilot CLI harness of its own',
      '✅ {Hooks|font-semibold} enforce memory hygiene and keep credentials out of memory',
      '✅ A background {heartbeat|font-semibold} keeps its memory fresh, with Discord access from my phone',
    ],
    careerExperience: 'My Project',
  },
  {
    id: 'portfolio-website-v1',
    title: 'My Own Portfolio Website - Version 1.0',
    description:
      'The first iteration of my personal portfolio website, showcasing my projects and skills.',
    fullDescription: [
      'At this point, I had already started doing some freelance work and saw the need for a portfolio website.',
      'Nothing impressive, but I just wanted to get something up quickly to showcase my skills and projects, especially the ones that I did not have the space to highlight on my resume.',
    ],
    lessons: [],
    achievements: [],
    images: [MyPortfolioV1Home, MyPortfolioV1AboutMe, MyPortfolioV1Projects],
    date: 'Apr 2021',
    domains: [DOMAINS.WEB],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.NEXT_JS,
      TECHNOLOGIES.GITHUB_ACTIONS,
    ],
    githubUrl: '',
    liveUrl: '',
    careerExperience: 'My Project',
  },
  {
    id: 'portfolio-website-v3',
    title: 'My Own Portfolio Website - Version 3.0',
    description:
      'The third version of my portfolio website: a ground-up rebuild, and the site you are reading now.',
    fullDescription: [
      'This is the site you are reading now. Version 2 was built by GitHub Copilot and me alone; version 3 was built with {MILO|font-semibold text-primary}, my own AI chief of staff, and it was a {ground-up rebuild|font-semibold}, not a refresh.',
      'We designed it before writing a line of code. I passed the layouts and sent the content back, because a page can look right and still say the wrong thing. So every project page now tells {my own story in my own words|font-semibold text-primary}: what I built, how it felt and how I grew.',
      'Underneath, it is a statically exported {Next.js|font-semibold} site on GitHub Pages. All of the content lives in typed data modules, and every deploy runs lint, a type check, {Vitest at 100% coverage|font-semibold text-success}, the build, and a script that checks every link, page title and retired phrase in the exported site before anything goes live. Along the way, 46 unused packages left the project.',
    ],
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 📝 Content before layout',
      'A layout can pass while the content fails. Settling what each section says before polishing how it looks kept me from shipping a beautiful page about the wrong thing.',
      '# {Takeaway #2:|text-xl font-semibold} 🔍 Let the machine check what you will forget',
      'A static site has no server to fail, but it can still ship a broken link or a title I retired months ago. A small script that reads the exported site before every deploy catches what a reviewer would miss.',
    ],
    achievements: [
      '✅ Ground-up rebuild to an approved design: a career timeline, a filterable portfolio and case-study pages',
      '✅ {100% test coverage|font-semibold text-success}, enforced in the deploy pipeline',
      '✅ An export check for broken links, page titles and retired text before every deploy',
      '✅ Removed {46 unused packages|font-semibold}',
    ],
    images: [MyPortfolioV3Portfolio],
    date: 'Dec 2026',
    domains: [DOMAINS.WEB],
    technologies: [
      TECHNOLOGIES.REACT_JS,
      TECHNOLOGIES.TYPESCRIPT_WEB,
      TECHNOLOGIES.NEXT_JS,
      TECHNOLOGIES.VITEST,
      TECHNOLOGIES.GITHUB_ACTIONS,
      TECHNOLOGIES.CLAUDE_CODE,
    ],
    githubUrl: 'https://github.com/ollehmichael/ollehmichael.github.io',
    liveUrl: 'https://ollehmichael.github.io',
    careerExperience: 'My Project',
  },
  {
    id: 'ledger',
    title: 'Ledger — iPad Desk Dashboard',
    description:
      'An always-on iPad mini at my desk that mirrors my calendar, reminders and tasks at four zoom levels.',
    fullDescription: [
      'I wanted to see my time without opening an app. {Ledger|font-semibold text-primary} is an iPad mini propped up on my desk that never turns off: a calm, glanceable mirror of my calendar, my reminders and my Notion tasks, at four zoom levels — {today|font-semibold}, {the week|font-semibold}, {the month|font-semibold} and {the years|font-semibold}.',
      'It only reads; it never writes back to any of them. That one rule shaped everything, because Ledger is {furniture, not an app you open|font-semibold text-primary}. It has to survive being ignored for a week, and the worst thing it can do is show a calm, wrong number, because nothing prompts you to look twice. So it refreshes itself every two minutes and keeps track of how fresh each source is.',
      'It is written in {SwiftUI|font-semibold} with Swift 6 strict concurrency, and its domain logic lives in a package that imports nothing but Foundation. The design was measured rather than judged: the screens are checked against the design artboards, not against my impression of them.',
    ],
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 🪑 A calm wrong number is worse than a loud error',
      'Something you only glance at is never questioned. Designing for being ignored meant designing for trust first.',
      "# {Takeaway #2:|text-xl font-semibold} 📐 Measure the design, don't judge it",
      'Checking the build against the artboards turned design reviews from opinions into checks.',
    ],
    achievements: [
      '✅ Four zoom levels over Apple Calendar, Apple Reminders and Notion, {read-only|font-semibold}',
      '✅ SwiftUI with {Swift 6 strict concurrency|font-semibold}',
      '✅ Always on, refreshing itself every two minutes',
    ],
    images: [LedgerToday, LedgerMonth, LedgerYears],
    date: 'Aug 2026',
    domains: [DOMAINS.MOBILE],
    technologies: [TECHNOLOGIES.SWIFT, TECHNOLOGIES.CLAUDE_CODE],
    githubUrl: '',
    liveUrl: '',
    careerExperience: 'My Project',
  },
  {
    id: 'milo-desktop',
    title: 'MILO Desktop — a macOS App for Working with MILO',
    description:
      'My own version of the Claude desktop app: a real Claude Code terminal beside a board MILO draws on while it talks.',
    fullDescription: [
      "I'm a very visual learner, and a terminal is not a visual place. {MILO Desktop|font-semibold text-primary} is my own version of the Claude desktop app, built around the way I already work: a real {Claude Code|font-semibold} session in a terminal pane, beside a {board that MILO draws on while it talks|font-semibold text-primary}.",
      'It is a native {Swift|font-semibold} app. The terminal pane wears my own iTerm2 colours and key bindings, read from my settings at runtime rather than copied. MILO draws through its own {MCP|font-semibold} server: it asks the board to draw, waits until the picture has actually rendered, and only then records it. Tabs hold parallel sessions, and a status bar shows what Claude Code reports about itself, my usage quota included.',
    ],
    lessons: [
      '# {Takeaway #1:|text-xl font-semibold} 👀 Green tests are not a working app',
      'Four green test suites, a 100% coverage gate and a clean build told me nothing about whether it worked, because nobody had actually looked at it. Now looking at the running app is part of done.',
      '# {Takeaway #2:|text-xl font-semibold} 🔒 Do the irreversible step last',
      "The board only records a drawing after it has rendered. Doing the step that can't be undone last meant there was never a card on the board without its picture.",
    ],
    achievements: [
      '✅ A real Claude Code session in a native terminal pane, wearing my own iTerm2 setup',
      '✅ A board MILO draws on through its own {MCP server|font-semibold}',
      '✅ Tabs for parallel sessions and a live status bar, {usage quota|font-semibold} included',
    ],
    images: [],
    date: 'Sep 2026',
    domains: [DOMAINS.AI_POWERED, DOMAINS.OTHERS],
    technologies: [
      TECHNOLOGIES.SWIFT,
      TECHNOLOGIES.CLAUDE_CODE,
      TECHNOLOGIES.MCP,
    ],
    githubUrl: '',
    liveUrl: '',
    careerExperience: 'My Project',
  },
];
