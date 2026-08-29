const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h11M11 6l4 4-4 4" />
  </svg>
)

const ExternalIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M7 5h8v8M15 5 6 14M13 15H5V7" />
  </svg>
)

const interests = [
  {
    number: '01',
    title: 'Urban systems',
    text: 'How mobility, housing, and public infrastructure shape opportunity across neighborhoods.',
  },
  {
    number: '02',
    title: 'Responsible AI',
    text: 'Transparent and accountable computational methods for high-stakes public decisions.',
  },
  {
    number: '03',
    title: 'Collective behavior',
    text: 'The social dynamics that influence cooperation, trust, and resilience in communities.',
  },
]

const projects = [
  {
    status: 'Active study',
    title: 'Mapping the 15-minute city',
    text: 'A comparative study of access to essential services across six global cities using mobility traces and participatory mapping.',
  },
  {
    status: 'Open collaboration',
    title: 'Civic AI audit toolkit',
    text: 'An open framework helping local governments evaluate fairness, transparency, and public value in automated systems.',
  },
]

const publications = [
  {
    year: '2025',
    type: 'Journal article',
    title: 'Beyond proximity: Measuring lived access in the 15-minute city',
    citation: 'Chen, M., Alvarez, R., & Okafor, N. Journal of Urban Analytics, 9(2), 114-138.',
    url: 'https://scholar.google.com/scholar?q=Beyond+proximity+Measuring+lived+access+in+the+15-minute+city',
  },
  {
    year: '2024',
    type: 'Conference paper',
    title: 'Auditing public algorithms through community-grounded evaluation',
    citation: 'Chen, M. & Singh, P. Proceedings of the ACM Conference on Fairness, Accountability, and Transparency.',
    url: 'https://scholar.google.com/scholar?q=Auditing+public+algorithms+through+community-grounded+evaluation',
  },
  {
    year: '2023',
    type: 'Journal article',
    title: 'Social infrastructure and neighborhood resilience after disruption',
    citation: 'Chen, M., Bell, T., & Hassan, L. Cities and Society, 18(4), 422-441.',
    url: 'https://scholar.google.com/scholar?q=Social+infrastructure+and+neighborhood+resilience+after+disruption',
  },
]

const profiles = [
  { label: 'Google Scholar', detail: 'Citations and papers', url: 'https://scholar.google.com/' },
  { label: 'ORCID', detail: '0000-0002-1825-0097', url: 'https://orcid.org/' },
  { label: 'GitHub', detail: 'Code and open data', url: 'https://github.com/' },
  { label: 'LinkedIn', detail: 'Professional profile', url: 'https://www.linkedin.com/' },
]

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {intro && <p className="section-intro">{intro}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Maya Chen, home">
          <span className="brand-mark">MC</span>
          <span className="brand-text">Maya Chen</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a className="nav-contact" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Computational social scientist</p>
            <h1>
              Dr. Maya
              <span>Chen</span>
            </h1>
            <p className="hero-title">Associate Professor of Urban Data &amp; Public Policy</p>
            <p className="hero-bio">
              I study how data, technology, and human behavior shape more equitable cities. My work
              combines computational methods with community-centered research to make public systems
              more legible and accountable.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore my research <ArrowIcon />
              </a>
              <a className="text-link" href="mailto:maya.chen@northbridge.edu">
                maya.chen@northbridge.edu
              </a>
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-accent" aria-hidden="true" />
            <figure>
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=85"
                alt="Portrait of Dr. Maya Chen"
              />
              <figcaption>
                <span>Northbridge University</span>
                <a href="https://unsplash.com/photos/mEZ3PoFGs_k" target="_blank" rel="noreferrer">
                  Photo: Unsplash
                </a>
              </figcaption>
            </figure>
          </div>

          <div className="hero-note" aria-label="Research approach">
            <span className="note-line" />
            <p>Data for the public good</p>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-label">
            <p className="eyebrow">About</p>
            <p className="section-number">01 / 04</p>
          </div>
          <div className="about-lead">
            <h2>I ask how we can build public technologies that work for everyone.</h2>
          </div>
          <div className="about-body">
            <p>
              I am an Associate Professor at Northbridge University, where I direct the Civic Data
              Lab. My research sits at the intersection of computational social science, urban
              planning, and technology policy.
            </p>
            <p>
              Before joining Northbridge, I was a postdoctoral fellow at the Metropolitan Data
              Institute. I hold a PhD in Information Science and an MSc in Urban Planning. My work
              has been supported by the National Science Foundation and the Sloan Foundation.
            </p>
            <a className="inline-link" href="#contact">
              More about collaboration <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="research section" id="research">
          <SectionHeading
            eyebrow="02 / Research"
            title="Questions with public consequence."
            intro="My group uses large-scale data, field research, and participatory methods to understand complex social systems without losing sight of the people within them."
          />

          <div className="interest-grid">
            {interests.map((interest) => (
              <article className="interest-card" key={interest.title}>
                <span>{interest.number}</span>
                <h3>{interest.title}</h3>
                <p>{interest.text}</p>
              </article>
            ))}
          </div>

          <div className="projects-block">
            <div className="projects-intro">
              <p className="eyebrow">Current projects</p>
              <h3>Work in progress</h3>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project" key={project.title}>
                  <p className="project-status">{project.status}</p>
                  <h4>{project.title}</h4>
                  <p>{project.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="publications section" id="publications">
          <SectionHeading
            eyebrow="03 / Publications"
            title="Selected writing"
            intro="Recent publications on urban accessibility, accountable algorithms, and resilient communities."
          />

          <div className="publication-list">
            {publications.map((publication) => (
              <article className="publication" key={publication.title}>
                <div className="publication-meta">
                  <span>{publication.year}</span>
                  <span>{publication.type}</span>
                </div>
                <div className="publication-copy">
                  <h3>{publication.title}</h3>
                  <p>{publication.citation}</p>
                </div>
                <a
                  href={publication.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Find ${publication.title} on Google Scholar`}
                >
                  <ExternalIcon />
                </a>
              </article>
            ))}
          </div>

          <a className="button button-outline" href="https://scholar.google.com/" target="_blank" rel="noreferrer">
            View Google Scholar <ExternalIcon />
          </a>
        </section>

        <section className="contact section" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">04 / Contact</p>
            <h2>Let&apos;s exchange ideas.</h2>
            <p>
              I welcome conversations with researchers, practitioners, students, and communities
              working toward more just and understandable public systems.
            </p>
            <a className="email-link" href="mailto:maya.chen@northbridge.edu">
              maya.chen@northbridge.edu <ArrowIcon />
            </a>
          </div>

          <div className="profile-links" aria-label="Academic and social profiles">
            {profiles.map((profile) => (
              <a href={profile.url} target="_blank" rel="noreferrer" key={profile.label}>
                <span>
                  <strong>{profile.label}</strong>
                  <small>{profile.detail}</small>
                </span>
                <ExternalIcon />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">MC</span>
          <span className="brand-text">Maya Chen</span>
        </a>
        <p>Associate Professor of Urban Data &amp; Public Policy</p>
        <p>&copy; {new Date().getFullYear()} Maya Chen</p>
      </footer>
    </>
  )
}

export default App
