// Text and links for the home page. Copy comes from the Club Overview and the
// Club Design Document; update it there first, then here.

import discordIcon from "../../assets/tools/discord.svg";
import djangoIcon from "../../assets/tools/django.svg";
import dockerIcon from "../../assets/tools/docker.svg";
import figmaIcon from "../../assets/tools/figma.svg";
import githubIcon from "../../assets/tools/github.svg";
import githubactionsIcon from "../../assets/tools/githubactions.svg";
import postgresqlIcon from "../../assets/tools/postgresql.svg";
import reactIcon from "../../assets/tools/react.svg";

// TODO: replace with the club's permanent Discord invite link
export const DISCORD_INVITE_URL = "https://discord.gg/REPLACE_ME";
export const GITHUB_URL = "https://github.com/gmu-software-engineering-collective";

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "how-we-work", label: "How We Work" },
  { id: "projects", label: "Projects" },
  { id: "learning", label: "Learning" },
  { id: "pods", label: "Pods" },
];

// One-color logos from Simple Icons; each mark belongs to its company
export const TOOLS = [
  { name: "GitHub", icon: githubIcon },
  { name: "React", icon: reactIcon },
  { name: "Django", icon: djangoIcon },
  { name: "PostgreSQL", icon: postgresqlIcon },
  { name: "Docker", icon: dockerIcon },
  { name: "GitHub Actions", icon: githubactionsIcon },
  { name: "Figma", icon: figmaIcon },
  { name: "Discord", icon: discordIcon },
];

export const ABOUT = {
  intro: "Leaders facilitate, they don't lecture. Everything is written down, so anyone can catch up and the club outlives its founders.",
  mission: "We're building a software engineering organization, not a coding club: a place where students learn how real teams plan, design, build, review, and ship software together.",
  vision: "A professionally run student engineering org where every member leaves with portfolio-quality work and experience that carries into internships and full-time roles.",
};

export const DIFFERENCES = [
  "Building and shipping real systems",
  "Leaders as facilitators",
  "Documentation first",
  "One repeatable process",
];


export const WORKFLOW_STEPS = ["Issue", "Design", "Pull request", "Review", "Merge"];

// Example design review shown in "Build Real Software, Then Get It Reviewed".
// Each feedback item has a numbered pin placed on the matching note in the diagram (x, y in % of the image).
export const REVIEW_EXAMPLE = {
  title: "Design: file upload service",
  number: 12,
  branch: "design-upload",
  explanation:
    "Uploads go through API Gateway and a Lambda that validates each file and stores it in S3. S3 sends an event on each upload and the file's metadata is saved in DynamoDB. Downloads read the metadata, fetch the file, and serve it through a CDN.",
  decision:
    "Serverless functions with S3 storage, because the brief puts low storage cost ahead of upload speed for files up to 10 MB.",
  feedbackIntro: "Clear design, and the storage choice fits the cost constraint. Two questions before this merges:",
  feedback: [
    { topic: "APIs", question: "can the upload and download APIs be simplified?", pin: { x: "33.9%", y: "36.7%" } },
    { topic: "Metadata", question: "how do the APIs talk to the metadata database?", pin: { x: "64.2%", y: "60.1%" } },
  ],
};

// Projects to showcase; add one entry per project as pods build them.
// status: "in-progress" | "shipped" | "planning". screenshot: an imported image, or null for an empty slot.
export const PROJECTS = [
  {
    name: "SEC Website",
    status: "in-progress",
    summary:
      "The club's official website, built from the ground up with our own engineering process. It's the training ground for every pod this semester.",
    stack: ["React", "Vite", "Django", "PostgreSQL"],
    repo: GITHUB_URL,
    screenshot: null,
  },
];

// Week-one steps, in order. Shown as a terminal script in Start Here.
export const START_HERE = [
  {
    title: "Join the Discord",
    text: "Where pods meet, questions get answered, and work gets assigned.",
    link: "join the server",
    href: DISCORD_INVITE_URL,
  },
  {
    title: "Go to Workshop 1",
    text: "How our workflow works: the board, issues, branches, and pull requests.",
    link: "see the schedule",
    href: "#learning",
  },
  {
    // TODO: link the setup guide once it exists
    title: "Set up your machine",
    text: "Git, Node, Python, and the club repo running on your laptop.",
    link: "open the setup guide",
    href: "#",
  },
  {
    title: "Read the principles",
    text: "Ten rules every member follows. Reading them takes about five minutes.",
    link: "read the principles",
    href: "#",
  },
  {
    title: "Pick a good first issue",
    text: "Small tasks, usually under fifteen minutes, so your first pull request happens in week one.",
    link: "browse issues",
    href: "#",
  },
];

export const LEARNING_VALUES = [
  {
    name: "Research before implementation",
    text: "every non-trivial feature starts with research notes and a clear recommendation.",
  },
  {
    name: "Learning over ego",
    text: "every pull request, workshop, and project is a learning artifact.",
  },
  {
    name: "Teach it back",
    text: "a member who learned something two weeks ago can teach it well, because the format does the heavy lifting.",
  },
];

// Club Design Document, section 6.4
export const WORKSHOPS = [
  { topic: "How our engineering workflow works", detail: "The board, GitHub, issues, branches, pull requests" },
  { topic: "Git and GitHub flow", detail: "Every member's first real pull request" },
  { topic: "Writing good engineering tasks", detail: "Acceptance criteria and the Definition of Done" },
  { topic: "Documentation for engineers", detail: "READMEs, ADRs, meeting notes, setup guides" },
  { topic: "REST APIs from first principles", detail: "The first project endpoints" },
  { topic: "Database design", detail: "Users, projects, and roles in PostgreSQL" },
  { topic: "Authentication from scratch", detail: "Register and login, before reaching for a framework" },
  { topic: "CI/CD basics", detail: "The pipeline that runs on every pull request" },
  { topic: "Testing", detail: "Unit and integration tests, required before merge" },
  { topic: "System design for the website", detail: "A full walkthrough of what we built" },
];

export const LEARNING_CYCLE = ["Learn", "Apply", "Refactor", "Teach", "Document"];

export const PR_TEMPLATE_LINES = [
  { text: "## Summary", kind: "heading" },
  { text: "What changed and why.", kind: "comment" },
  { text: "" },
  { text: "## Linked issue", kind: "heading" },
  { text: "Closes #12" },
  { text: "" },
  { text: "## Checklist", kind: "heading" },
  { text: "- [x] Tests pass locally" },
  { text: "- [x] CI pipeline passes" },
  { text: "- [x] Documentation updated" },
  { text: "- [x] No secrets committed" },
  { text: "- [ ] Every acceptance criterion is met" },
];

// Club Design Document, section 1.3
export const PODS = [
  {
    name: "Frontend",
    title: "Pages people use",
    text: "UI components, pages, responsive layout, and design system implementation.",
    includes: ["Figma to code", "Accessible markup", "Client-side validation"],
  },
  {
    name: "Backend",
    title: "APIs and data",
    text: "REST API design, business logic, authentication, and the database schema.",
    includes: ["Auth and permissions", "Database design", "Input validation"],
  },
  {
    name: "DevOps",
    title: "Ship it safely",
    text: "CI/CD pipelines, Docker, deployment, environments, and secrets management.",
    includes: ["GitHub Actions", "Branch protection", "Staging and production"],
  },
  {
    name: "QA",
    title: "Make it trustworthy",
    text: "Test suites, accessibility checks, mobile testing, and regression coverage.",
    includes: ["Test coverage review", "QA sprint before release", "Bug triage"],
  },
];
