const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const ExternalIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
    <path d="M14 5h5v5M19 5l-9 9M18 13v6H5V6h6" />
  </svg>
)

const MailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
    <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
  </svg>
)

const socialLinks = [
  { label: 'Google Scholar', href: 'https://scholar.google.com/' },
  { label: 'ORCID', href: 'https://orcid.org/' },
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
]

const interests = [
  {
    number: '01',
    title: 'Urban climate risk',
    text: 'Mapping neighborhood-scale heat and flood exposure to reveal how environmental risks intersect with housing and public health.',
  },
  {
    number: '02',
    title: 'Responsible spatial AI',
    text: 'Building interpretable geospatial models that make uncertainty visible and remain accountable to the communities they describe.',
  },
  {
    number: '03',
    title: 'Open civic data',
    text: 'Designing reproducible tools and public datasets that help cities turn climate evidence into transparent, equitable decisions.',
  },
]

const projects = [
  {
    status: 'Active · 2024–2027',
    title: 'StreetShade Atlas',
    text: 'A block-level model combining satellite observations, street-tree inventories, and pedestrian mobility to identify priority corridors for urban cooling.',
    tags: ['Remote sensing', 'Spatial modeling', 'Open data'],
  },
  {
    status: 'Active · 2025–2026',
    title: 'Civic Climate Signals',
    text: 'A participatory research program that pairs low-cost environmental sensors with resident knowledge across six coastal neighborhoods.',
    tags: ['Citizen science', 'Sensors', 'Co-design'],
  },
]

const publications = [
  {
    year: '2025',
    title: 'Whose shade counts? Auditing equity in urban canopy prioritization models',
    authors: 'Marín, E., Okafor, N., & Chen, L.',
    journal: 'Landscape and Urban Planning, 258, 105312.',
    type: 'Journal article',
  },
  {
    year: '2024',
    title: 'Neighborhood-scale heat exposure from open satellite and mobility data',
    authors: 'Marín, E. & Shah, P.',
    journal: 'Environmental Research: Climate, 3(2), 025008.',
    type: 'Journal article',
  },
  {
    year: '2023',
    title: 'Participatory sensing for accountable climate adaptation',
    authors: 'Okafor, N., Marín, E., & Bell, S.',
    journal: 'Proceedings of the ACM on Human-Computer Interaction, 7(CSCW2), 1–26.',
    type: 'Conference paper',
  },
]

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Elena Marín research portfolio, home">
          <span className="brand-mark" aria-hidden="true">EM</span>
          <span className="brand-name">Elena Marín</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Research portfolio <span aria-hidden="true">/</span> Barcelona, Spain</p>
            <h1 id="hero-title">Dr. Elena<br /><em>Marín</em></h1>
            <p className="hero-role">Environmental data scientist &amp; urban systems researcher</p>
            <p className="hero-intro">
              I study how data can help cities prepare for climate change without losing sight of the people, histories, and neighborhoods behind every model.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">
                Explore my research <ArrowIcon />
              </a>
              <a className="text-link" href="mailto:elena.marin@example.edu">
                <MailIcon /> Email Elena
              </a>
            </div>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=85"
                alt="Dr. Elena Marín smiling in a bright office"
                width="900"
                height="1125"
              />
            </div>
            <p className="portrait-caption"><span aria-hidden="true">↳</span> Associate Professor<br />Center for Urban Futures</p>
          </div>

          <aside className="hero-note" aria-label="Current research focus">
            <span className="note-line" aria-hidden="true"></span>
            <p><strong>Currently investigating</strong><br />Heat equity at street level</p>
          </aside>
        </section>

        <section className="about section-pad" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <p className="section-number" aria-hidden="true">01</p>
            <div>
              <p className="eyebrow">About</p>
              <h2 id="about-title">Evidence for more<br /><em>livable cities.</em></h2>
            </div>
          </div>
          <div className="about-content">
            <p className="lead">
              My work sits at the intersection of climate science, spatial computing, and public policy.
            </p>
            <div className="about-columns">
              <p>
                As an Associate Professor at the Center for Urban Futures, I lead the Climate &amp; Cities Lab, an interdisciplinary group using remote sensing, community-generated data, and responsible artificial intelligence to understand environmental risk.
              </p>
              <p>
                I received my <abbr title="Doctor of Philosophy">PhD</abbr> in Geography from University College London and previously worked with city governments across Europe and Latin America. I believe rigorous methods and meaningful public participation belong in the same research process.
              </p>
            </div>
            <dl className="facts" aria-label="Career highlights">
              <div><dt>12+</dt><dd>Years in research</dd></div>
              <div><dt>28</dt><dd>Peer-reviewed papers</dd></div>
              <div><dt>9</dt><dd>City partnerships</dd></div>
            </dl>
          </div>
        </section>

        <section className="research section-pad" id="research" aria-labelledby="research-title">
          <div className="section-heading research-heading">
            <p className="section-number" aria-hidden="true">02</p>
            <div>
              <p className="eyebrow">Research</p>
              <h2 id="research-title">Questions that guide<br /><em>the work.</em></h2>
            </div>
          </div>

          <div className="interest-list" aria-label="Research interests">
            {interests.map((interest) => (
              <article className="interest" key={interest.number}>
                <p className="interest-number" aria-hidden="true">{interest.number}</p>
                <h3>{interest.title}</h3>
                <p>{interest.text}</p>
              </article>
            ))}
          </div>

          <div className="projects-heading">
            <h3>Current projects</h3>
            <p>Collaborative work now underway</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="project-status"><span aria-hidden="true"></span>{project.status}</p>
                <h4>{project.title}</h4>
                <p>{project.text}</p>
                <ul className="tag-list" aria-label={`${project.title} methods`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="publications section-pad" id="publications" aria-labelledby="publications-title">
          <div className="section-heading">
            <p className="section-number" aria-hidden="true">03</p>
            <div>
              <p className="eyebrow">Selected publications</p>
              <h2 id="publications-title">Recent writing &amp;<br /><em>open scholarship.</em></h2>
            </div>
          </div>

          <div className="publication-list">
            {publications.map((publication) => (
              <article className="publication" key={publication.title}>
                <p className="publication-year">{publication.year}</p>
                <div className="publication-copy">
                  <p className="publication-type">{publication.type}</p>
                  <h3>{publication.title}</h3>
                  <p>{publication.authors} <cite>{publication.journal}</cite></p>
                </div>
                <a
                  className="publication-link"
                  href={`https://scholar.google.com/scholar?q=${encodeURIComponent(publication.title)}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Search Google Scholar for: ${publication.title} (opens in a new tab)`}
                >
                  View paper <ExternalIcon />
                </a>
              </article>
            ))}
          </div>
          <p className="sample-note">Publication citations are illustrative content for this sample portfolio.</p>
          <a className="button button-outline" href="https://scholar.google.com/" target="_blank" rel="noreferrer">
            View all on Google Scholar <ExternalIcon />
          </a>
        </section>

        <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
          <p className="section-number" aria-hidden="true">04</p>
          <div className="contact-main">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let’s ask better<br /><em>questions together.</em></h2>
            <p>
              I welcome conversations about research collaborations, doctoral supervision, public-interest data, and invited talks.
            </p>
            <a className="contact-email" href="mailto:elena.marin@example.edu">
              elena.marin@example.edu <ArrowIcon />
            </a>
          </div>
          <nav className="social-links" aria-label="Academic and social profiles">
            {socialLinks.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                <span>{link.label}</span>
                <ExternalIcon />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </nav>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Elena Marín. Sample fictional portfolio.</p>
        <nav aria-label="Footer navigation">
          <a href="#home">Back to top</a>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
        </nav>
      </footer>
    </>
  )
}

export default App
