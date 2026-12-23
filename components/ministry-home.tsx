import Image from 'next/image'
import { cookies } from 'next/headers'
import { ProjectsSection } from '@/components/projects-section'
import { ThemeToggle } from '@/components/theme-toggle'
import { getPublishedProjects } from '@/lib/cms'

const whatsappHref = 'https://wa.me/256788440235?text=Hello%20Healing%20Hearts%20Ministries%2C%20I%27d%20love%20to%20learn%20how%20I%20can%20help.'

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: 'https://thesvg.org/icons/instagram/mono.svg' },
  { name: 'Facebook', href: 'https://www.facebook.com/', icon: 'https://thesvg.org/icons/facebook/mono.svg' },
  { name: 'YouTube', href: 'https://www.youtube.com/', icon: 'https://thesvg.org/icons/youtube/mono.svg' },
  { name: 'TikTok', href: 'https://www.tiktok.com/', icon: 'https://thesvg.org/icons/tiktok/mono.svg' },
]

const focusAreas = [
  {
    number: '01',
    title: 'Care for children',
    description: 'Standing beside vulnerable children and supporting access to education, encouragement, and a brighter future.',
    image: '/healing-hearts/family-support.jpeg',
    alt: 'Community members gathered with a family in Uganda',
  },
  {
    number: '02',
    title: 'Support families',
    description: 'Sharing food and practical help with families facing difficult living conditions, with care and dignity.',
    image: '/healing-hearts/food-support.jpeg',
    alt: 'A community food support distribution in Uganda',
  },
  {
    number: '03',
    title: 'Bring people together',
    description: 'Making space for neighbors to encourage one another, share what they have, and build a healthier community.',
    image: '/healing-hearts/food-distribution.jpeg',
    alt: 'Families receiving essential food supplies during community outreach',
  },
]

export async function MinistryHome() {
  const projects = await getPublishedProjects()
  const cookieStore = await cookies()
  const savedTheme = cookieStore.get('site-theme')?.value
  const initialPreference = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'system'

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Healing Hearts Ministries home">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span className="brand-name">Healing Hearts<span>MINISTRIES &amp; PEACE CHURCH</span></span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#about">About us</a>
          <a href="#work">What we do</a>
          <a href="#projects">Projects</a>
          <a href="#church">Our church</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="header-cta" href={whatsappHref} target="_blank" rel="noreferrer">Get involved <span aria-hidden="true">↗</span></a>
          <ThemeToggle initialPreference={initialPreference} />
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> NAKIVALE REFUGEE SETTLEMENT · UGANDA</p>
          <h1>Hope grows<br />when we <em>show up.</em></h1>
          <p className="hero-description">Sharing the love of Jesus through practical care for children, families, and the community we call home.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">See how we serve <span aria-hidden="true">↓</span></a>
            <a className="text-link" href={whatsappHref} target="_blank" rel="noreferrer">Join the work <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-note"><span className="note-rule" /><span>Faith in action. Hope for every heart.</span></div>
        </div>
        <div className="hero-visual">
          <Image src="/healing-hearts/community-gathering.jpeg" alt="Children and families gathered together during a community outreach visit" fill priority sizes="(max-width: 800px) 100vw, 54vw" className="hero-image" />
          <div className="image-caption"><span className="caption-dot" /> Together, we make room for hope.</div>
          <div className="hero-quote"><span aria-hidden="true">“</span><p>Let us not love with words or speech but with actions and in truth.</p><small>1 John 3:18</small></div>
        </div>
      </section>

      <section className="welcome-band" id="about">
        <div className="welcome-label">ABOUT US · NAKIVALE, UGANDA</div>
        <div className="welcome-copy"><h2>A community rooted in faith, growing in hope.</h2><p>Healing Hearts Ministries &amp; Peace Church is a Christian community serving Nakivale Refugee Settlement in Uganda. Guided by the love of Jesus, we offer spiritual encouragement and practical support to children, families, and neighbors, trusting in the resources God provides. We hope to nurture a caring community where people look after one another and the environment, and every heart can find hope and belonging.</p><a className="text-link" href="#contact">Come alongside us <span aria-hidden="true">↗</span></a></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading"><div><p className="eyebrow">LOVE MADE VISIBLE</p><h2>Here for one another.</h2></div><p className="section-intro">Small acts of care can carry a family through a difficult day—and help a whole community move forward together.</p></div>
        <div className="focus-grid">{focusAreas.map((item) => <article className="focus-card" key={item.number}><div className="focus-image-wrap"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 33vw" className="focus-image" /></div><div className="focus-card-copy"><span className="focus-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p><a href={whatsappHref} target="_blank" rel="noreferrer" aria-label={`Ask how to help: ${item.title}`} className="card-arrow">↗</a></div></article>)}</div>
      </section>

      <ProjectsSection projects={projects} whatsappHref={whatsappHref} />

      <section className="church-section" id="church">
        <div className="church-kicker"><span className="eyebrow-dot" /> A PLACE TO GATHER</div>
        <div className="church-content"><h2>Building a home<br />for faith and <em>belonging.</em></h2><div className="church-story"><p>By God&apos;s grace, our church building has been roofed. Finishing work remains, and we are trusting in God for the strength, wisdom, and resources to complete this shared place of worship.</p><p>We would be grateful for your prayers and encouragement as this community takes its next steps together.</p><a href={whatsappHref} target="_blank" rel="noreferrer" className="button button-light">Pray with us <span aria-hidden="true">↗</span></a></div></div>
        <div className="church-footer"><span>ONE COMMUNITY · MANY WAYS TO CARE</span><span>NAKIVALE, UGANDA</span></div>
      </section>

      <section className="contact-section" id="contact">
        <p className="eyebrow">YOU ARE WELCOME HERE</p><h2>Let&apos;s bring hope<br />within reach.</h2><p className="contact-copy">Whether you would like to pray, learn more, or walk alongside our community, we would love to hear from you.</p>
        <div className="contact-actions"><a className="button button-dark" href={whatsappHref} target="_blank" rel="noreferrer">Message us on WhatsApp <span aria-hidden="true">↗</span></a><a className="email-link" href="mailto:mudagirijoseph1@gmail.com">mudagirijoseph1@gmail.com</a></div>
        <div className="contact-location">NAKIVALE REFUGEE SETTLEMENT, UGANDA <span>·</span> +256 788 440 235</div>
      </section>

      <div className="social-strip">
        <nav className="social-links" aria-label="Social media">
          {socialLinks.map((social) => (
            <a
              className="social-link"
              href={social.href}
              key={social.name}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${social.name}`}
            >
              <img className="social-icon" src={social.icon} alt="" aria-hidden="true" width="18" height="18" />
            </a>
          ))}
        </nav>
      </div>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">H</span>
          <span className="brand-name">Healing Hearts<span>MINISTRIES &amp; PEACE CHURCH</span></span>
        </a>
        <p>Sharing love. Bringing hope. Changing lives.</p>
        <span className="copyright">© {new Date().getFullYear()} Healing Hearts Ministries</span>
      </footer>
    </main>
  )
}
