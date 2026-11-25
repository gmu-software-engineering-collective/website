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
    href: "#workshops",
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

// Upcoming workshops, in date order. These are EXAMPLES for the layout:
// replace them with the real semester plan before launch.
// date: local time as "YYYY-MM-DDTHH:MM", or null while the date is TBA.
export const WORKSHOPS = [
  { date: "2027-01-28T18:00", title: "Git & GitHub flow", detail: "Your first real pull request", tag: "git", place: "Room TBA" },
  { date: "2027-02-11T18:00", title: "REST APIs", detail: "Build the first project endpoints", tag: "API", place: "Room TBA" },
  { date: "2027-02-25T18:00", title: "Database design", detail: "Users, projects, and roles in PostgreSQL", tag: "SQL", place: "Room TBA" },
  { date: "2027-03-11T18:00", title: "Testing", detail: "Unit and integration tests", tag: "test", place: "Room TBA" },
];

// Topic areas workshops can cover; detail shows on hover
export const WORKSHOP_TOPICS = [
  { tag: "git", name: "Git & GitHub", detail: "Branches, pull requests, code review" },
  { tag: "</>", name: "Frontend", detail: "Components, state, talking to an API" },
  { tag: "API", name: "Backend & APIs", detail: "REST, routing, validation" },
  { tag: "SQL", name: "Databases", detail: "Schema design, SQL, PostgreSQL" },
  { tag: "auth", name: "Authentication", detail: "Sessions, tokens, passwords" },
  { tag: "test", name: "Testing", detail: "Unit and integration tests" },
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
