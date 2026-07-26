export const PORTFOLIO_CATEGORIES = [
  "Business Consulting Engagements",
  "Resume Transformations",
  "Brand Identity & Logo Design",
  "Website Design Projects",
  "Marketing Materials",
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type PortfolioProject = {
  slug: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  description: string;
  tools: string[];
  caseStudy: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "operations-process-redesign",
    title: "Operations Process Redesign for a Mid-Size Manufacturer",
    category: "Business Consulting Engagements",
    image: "/portfolio/business.svg",
    description:
      "Mapped and redesigned a production planning workflow to remove handoff delays and rework.",
    tools: ["Process Improvement", "Operations Consulting", "Project Management"],
    caseStudy:
      "A manufacturer's production planning process relied on manual handoffs between scheduling, procurement, and the shop floor, creating recurring delays. Process mapping surfaced three redundant approval steps and a single point of failure in scheduling. The redesigned workflow consolidated ownership, introduced a shared visibility tool, and reduced average order lead time meaningfully within the first full quarter.",
  },
  {
    slug: "digital-transformation-roadmap",
    title: "Digital Transformation Roadmap",
    category: "Business Consulting Engagements",
    image: "/portfolio/business.svg",
    description:
      "Built a phased technology and process roadmap to move a regional services firm off spreadsheet-based operations.",
    tools: ["Digital Transformation", "Business Strategy", "Market Analysis"],
    caseStudy:
      "A regional services firm was managing scheduling, invoicing, and client records across disconnected spreadsheets. A phased roadmap prioritized the highest-friction workflows first, sequencing tool adoption around the team's actual capacity to absorb change rather than a single disruptive rollout. The plan balanced near-term quick wins with a longer-term platform consolidation goal.",
  },
  {
    slug: "operations-director-resume-overhaul",
    title: "Operations Director Resume Overhaul",
    category: "Resume Transformations",
    image: "/portfolio/resume.svg",
    description:
      "Repositioned a 20-year operations career into an achievement-driven, ATS-optimized director-level resume.",
    tools: ["ATS Resume Writing", "Resume Optimization", "LinkedIn Branding"],
    caseStudy:
      "A senior operations leader with two decades of experience had a resume that read as a list of responsibilities rather than impact. The rewrite restructured the document around quantified outcomes, including cost savings, team growth, and process gains, and aligned keyword coverage with target director-level postings. A matching LinkedIn profile update followed the same narrative, and the client reported a significant increase in recruiter outreach within weeks.",
  },
  {
    slug: "career-pivot-resume-operations-to-product",
    title: "Career Pivot Resume: Operations to Product",
    category: "Resume Transformations",
    image: "/portfolio/resume.svg",
    description:
      "Reframed a decade of operations experience into a credible, product-management-ready resume for a full career change.",
    tools: ["Resume Optimization", "Career Planning", "Interview Coaching"],
    caseStudy:
      "A candidate moving from operations into product management had strong transferable skills but a resume that read as unrelated experience. The rewrite reframed each role around outcomes that map directly to product work, such as stakeholder management, prioritization, and shipping under constraints. Paired with targeted interview coaching, the candidate secured interviews at three companies within the first month of applying.",
  },
  {
    slug: "boutique-consultancy-brand-system",
    title: "Boutique Consultancy Brand System",
    category: "Brand Identity & Logo Design",
    image: "/portfolio/branding.svg",
    description:
      "Designed a full identity system, spanning mark, type, and color, for an independent strategy consultancy.",
    tools: ["Brand Identity", "Adobe Illustrator", "Figma"],
    caseStudy:
      "An independent consultancy needed a visual identity that read as established without appearing generic. The system paired a restrained geometric mark with an editorial type pairing and a muted, confident palette, then extended across a deck template, business cards, and a proposal document, giving every client touchpoint a consistent, premium feel.",
  },
  {
    slug: "renewable-energy-logo-mark",
    title: "Logo Mark for a Renewable Energy Startup",
    category: "Brand Identity & Logo Design",
    image: "/portfolio/branding.svg",
    description:
      "Created a versatile, single-color-capable logo mark built to work from a favicon to a storefront sign.",
    tools: ["Logo Design", "Adobe Illustrator", "Brand Identity"],
    caseStudy:
      "A renewable energy startup needed a mark flexible enough to appear on everything from a mobile app icon to large-format signage. The design process tested reduction to a single color and a single stroke weight early, ensuring legibility held at both extremes before any color or type system was layered on top.",
  },
  {
    slug: "creative-studio-portfolio-site",
    title: "Portfolio Site for a Creative Studio",
    category: "Website Design Projects",
    image: "/portfolio/web.svg",
    description:
      "Designed and built a fast, responsive portfolio site with a custom case-study template.",
    tools: ["Responsive Web Design", "HTML", "CSS", "JavaScript"],
    caseStudy:
      "A creative studio's previous site buried its best project work behind slow-loading, image-heavy templates. The rebuild prioritized load performance and a repeatable case-study template so the team could publish new work without custom development each time, while keeping the visual presentation distinct project to project.",
  },
  {
    slug: "ecommerce-storefront-redesign",
    title: "E-Commerce Storefront Redesign",
    category: "Website Design Projects",
    image: "/portfolio/web.svg",
    description:
      "Rebuilt a small retailer's storefront for faster load times, cleaner navigation, and a mobile-first checkout flow.",
    tools: ["Responsive Web Design", "UI/UX Design", "WordPress"],
    caseStudy:
      "A small retailer's existing site was slow on mobile, and its navigation buried best-selling categories. The redesign prioritized a mobile-first layout, simplified the path from homepage to checkout, and cleaned up product imagery. After launch, the client reported shorter checkout times and fewer abandoned carts.",
  },
  {
    slug: "trade-show-collateral-suite",
    title: "Trade Show Collateral Suite",
    category: "Marketing Materials",
    image: "/portfolio/marketing.svg",
    description:
      "Produced a cohesive suite of banners, one-pagers, and a leave-behind brochure for an industry trade show.",
    tools: ["Graphic Design", "Adobe Photoshop", "Brand Identity"],
    caseStudy:
      "Ahead of an industry trade show, the client needed booth graphics, printed one-pagers, and a leave-behind brochure produced on a tight timeline and a fixed print budget. Working from the existing brand system, the suite was designed as modular templates that shared layout grids and asset libraries, so the full set could be produced and proofed in under two weeks.",
  },
];
