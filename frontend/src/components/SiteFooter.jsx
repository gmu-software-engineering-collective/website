import discordIcon from "../assets/tools/discord.svg";
import githubIcon from "../assets/tools/github.svg";
import { DISCORD_INVITE_URL, GITHUB_URL } from "../pages/home/content";

const FOOTER_COLUMNS = [
  {
    title: "Club",
    links: [
      { label: "About", href: "#about" },
      { label: "How We Work", href: "#how-we-work" },
      { label: "Projects", href: "#projects" },
      { label: "Pods", href: "#pods" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Join Discord", href: DISCORD_INVITE_URL },
      { label: "Workshops", href: "#workshops" },
      { label: "GitHub", href: GITHUB_URL },
      { label: "Club Overview", href: "#" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "Discord", href: DISCORD_INVITE_URL, icon: discordIcon },
  { label: "GitHub", href: GITHUB_URL, icon: githubIcon },
];

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <strong>
              <img className="site-footer__logo" src="/favicon.svg" alt="" width="28" height="28" />
              Software Engineering Collective
            </strong>
            <ul className="site-footer__social">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <img src={link.icon} alt="" width="18" height="18" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__columns">
            {FOOTER_COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}><a href={link.href}>{link.label}</a></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© 2026 SEC · George Mason University</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
