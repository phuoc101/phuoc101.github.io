import Icon from './Icon';
import { site } from '../lib/content';

const socials = [
  { label: 'GitHub', icon: 'github', url: site.github_url },
  { label: 'LinkedIn', icon: 'linkedin', url: site.linkedin_url },
  { label: 'Google Scholar', icon: 'scholar', url: site.google_scholar_url },
  { label: 'ORCID', icon: 'file', url: site.orcid_url },
  { label: 'Email', icon: 'mail', url: site.email ? `mailto:${site.email}` : null },
].filter((item) => item.url);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="brand__mark" aria-hidden="true"><span /></span>
          <div>
            <strong>{site.name}</strong>
            <p>{site.footer_text}</p>
          </div>
        </div>
        <div className="footer__links">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={social.label}
              title={social.label}
            >
              <Icon name={social.icon} size={16} />
            </a>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span className="footer__note">☕ powered by curiosity</span>
      </div>
    </footer>
  );
}
