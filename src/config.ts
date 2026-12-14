// ============================================
// Jian's homepage — edit identity, links and section visibility here.
// Personal details not yet supplied are intentionally left empty.
// ============================================

export const site = {
  title: "JIAN XU",
  description: "Jian Xu — Ph.D. student in Computer Science and Engineering at the University of Texas at Arlington. Research interests: spatial intelligence and model efficiency. Current work focuses on geometric challenges and inference efficiency in world models, particularly those for robotics.",
  /** Your GitHub Pages URL, with no trailing slash. Must not contain "yourname". */
  url: "https://open-jian.github.io",
  lang: "en",
  /** Google Analytics ID. Leave "" to disable. */
  analyticsId: "",
  /** Hide the entire footer at the owner's request. */
  showFooter: false,
  /** Footer link back to the template. Set false to remove it. */
  showTemplateCredit: false,
};

export const author = {
  name: "JIAN XU",
  /** Unretouched seaside crop: square homepage portrait and auto-generated circular favicon. */
  avatar: "/images/jian-seaside-circle.jpg",
  bio: "Ph.D. Student in Computer Science and Engineering, University of Texas at Arlington",
  location: "",
  email: "jianxu.ac@gmail.com",
  /** GitHub remains hidden; supplied profile URLs appear beside the email. */
  github: "",
  x: "",
  googleScholar: "https://scholar.google.com/citations?user=uDWttbcAAAAJ",
  /** Owner-supplied LinkedIn profile URL. */
  linkedin: "https://www.linkedin.com/in/jian-xu-a1899a285/",
  /** Scholar user id, the part before the colon in a paper id. */
  googleScholarId: "uDWttbcAAAAJ",
  orcid: "",
};

export const navigation = {
  header: [
    { label: "About", href: "/#about" },
    { label: "Publications", href: "/#publications" },
    { label: "Journey", href: "/#journey" },
  ],
};

export const homePage = {
  name: "JIAN XU",
  nameCn: "",
  subtitle: "Ph.D. Student · CSE, UT Arlington",
  /** Toggle sections on/off. Set false to hide a section entirely. */
  sections: {
    aboutMe: true,
    research: false,
    news: false,
    experience: true,
    publications: true,
    education: true,
    projects: false,
    honors: false,
    services: false,
    skills: false,
  },
};

export const googleScholar = {
  /** Leave false until you have run the crawler. The sample fetches nothing. */
  enabled: false,
  /**
   * After the crawler pushes citation JSON, set this to your jsDelivr URL:
   * https://cdn.jsdelivr.net/gh/USER/REPO@google-scholar-stats/gs_data.json
   */
  statsUrl: "",
};

// ============================================
// Validation — checked at build time
// ============================================

function validateConfig() {
  const errors: string[] = [];

  if (!site.title || site.title === "Your Name")
    errors.push('site.title is required. Set it in src/config.ts');
  if (!site.url || site.url.includes("yourname"))
    errors.push('site.url is required. Set your GitHub Pages URL in src/config.ts');

  if (!author.name || author.name === "Your Name")
    errors.push('author.name is required. Set it in src/config.ts');

  if (errors.length > 0) {
    console.error("\n❌ Config validation failed:\n");
    errors.forEach((e) => console.error(`  • ${e}`));
    console.error("\nFix src/config.ts and try again.\n");
    throw new Error("Config validation failed — see messages above.");
  }
}

validateConfig();
