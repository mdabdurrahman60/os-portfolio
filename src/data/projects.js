const projects = [
  {
    id: "shopverse",
    name: "ShopVerse",
    icon: "🛒",
    desc: "Full-stack e-commerce platform with real-time inventory, Stripe payments & AI recommendations.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    liveUrl: "#",
    repoUrl: "#",
    readme: [
      {
        type: "heading",
        content: "ShopVerse — Modern E-Commerce Platform",
      },
      {
        type: "paragraph",
        content:
          "ShopVerse is a production-grade e-commerce platform built for scale and performance. Handles thousands of concurrent users with optimistic UI updates and real-time stock sync.",
      },
      {
        type: "subheading",
        content: "Features",
      },
      {
        type: "list",
        items: [
          "Real-time inventory management with WebSockets",
          "Stripe payment integration with webhooks",
          "AI-powered product recommendations via OpenAI",
          "Admin dashboard with analytics charts",
          "Mobile-responsive with PWA support",
        ],
      },
      {
        type: "subheading",
        content: "Architecture",
      },
      {
        type: "paragraph",
        content:
          "Frontend built with React + Redux Toolkit. Backend REST API with Express.js and MongoDB Atlas. Redis for session caching and Bull for job queues. Deployed on AWS ECS with CloudFront CDN.",
      },
    ],
  },
  {
    id: "ai-kanban",
    name: "AI Kanban Board",
    icon: "📋",
    desc: "Intelligent project management tool with AI task estimation and smart priority sorting.",
    tags: ["Next.js", "OpenAI", "TypeScript", "Prisma", "PostgreSQL"],
    liveUrl: "#",
    repoUrl: "#",
    readme: [
      { type: "heading", content: "AI Kanban Board" },
      {
        type: "paragraph",
        content:
          "Supercharges project management with GPT-4 integration for intelligent task breakdown, time estimation, and priority suggestions.",
      },
      { type: "subheading", content: "Features" },
      {
        type: "list",
        items: [
          "AI-powered task breakdown from plain descriptions",
          "Smart time estimation using historical data",
          "Drag-and-drop board with smooth animations",
          "Team collaboration with real-time cursors",
          "Progress analytics and burndown charts",
        ],
      },
      { type: "subheading", content: "Tech Stack" },
      {
        type: "paragraph",
        content:
          "Next.js 14 App Router, tRPC for type-safe API, Prisma ORM with PostgreSQL, Tailwind CSS, Framer Motion for animations.",
      },
    ],
  },
  {
    id: "livesync",
    name: "LiveSync Chat",
    icon: "💬",
    desc: "Real-time collaboration platform with video calls, file sharing & multi-room support.",
    tags: ["Socket.io", "WebRTC", "React", "Node.js", "AWS S3"],
    liveUrl: "#",
    repoUrl: "#",
    readme: [
      { type: "heading", content: "LiveSync — Real-Time Collaboration" },
      {
        type: "paragraph",
        content:
          "A Slack-alternative for small teams. Handles 10,000+ concurrent connections with horizontal scaling via Redis Pub/Sub.",
      },
      { type: "subheading", content: "Features" },
      {
        type: "list",
        items: [
          "Real-time messaging with Socket.io",
          "Peer-to-peer video calls via WebRTC",
          "File sharing stored in AWS S3",
          "Markdown support with syntax highlighting",
          "@mentions, emoji reactions, threads",
        ],
      },
    ],
  },
  {
    id: "os-portfolio",
    name: "OS Portfolio",
    icon: "🖥️",
    desc: "This portfolio! Interactive OS simulation with Windows & macOS modes.",
    tags: ["React", "Framer Motion", "Zustand", "Tailwind", "Vite"],
    liveUrl: "#",
    repoUrl: "#",
    readme: [
      { type: "heading", content: "OS Portfolio — You're Looking At It!" },
      {
        type: "paragraph",
        content:
          "A creative portfolio built as a fully interactive OS simulation. Choose between Windows and macOS modes, open draggable windows, browse projects, and explore skills.",
      },
      { type: "subheading", content: "Features" },
      {
        type: "list",
        items: [
          "OS selection with boot animation",
          "Draggable, resizable windows",
          "File system simulation with JSON data",
          "OS-accurate browser, editor, and explorer UIs",
          "Context menus, taskbar, dock, menu bar",
        ],
      },
    ],
  },
];

export default projects;