import { site } from "./content";

function App() {
  return (
    <div className="page">
      <header className="hero">
        <img
          className="hero-logo"
          src="/logo.png"
          alt="DJM Roof &amp; Build"
          width={540}
          height={178}
        />
        <p className="hero-eyebrow">Est. {site.established}</p>
        <h1 className="visually-hidden">{site.businessName}</h1>
        <p className="hero-lead">{site.tagline}</p>
        <div className="hero-actions">
          <a
            className="btn btn-primary"
            href={site.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            See work on Instagram
          </a>
          <a className="btn btn-secondary" href={`mailto:${site.contactEmail}`}>
            Get in touch
          </a>
        </div>
      </header>

      <main>
        <section className="section" aria-labelledby="about-heading">
          <h2 id="about-heading" className="section-title">
            About {site.ownerName}
          </h2>
          {site.intro.map((paragraph, index) => (
            <p key={`intro-${index}`} className="section-text">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="section" aria-labelledby="services-heading">
          <h2 id="services-heading" className="section-title">
            What we do
          </h2>
          <ul className="services">
            {site.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="work-heading">
          <h2 id="work-heading" className="section-title">
            Example work
          </h2>
          <p className="section-text">
            A selection of residential projects across Devon and Cornwall —
            shown during construction and, where available, completed.
            Locations are generalised to respect client privacy; fuller
            photography is on Instagram.
          </p>

          <div className="projects">
            {site.projects.map((project) => (
              <article key={project.id} className="project">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-area">{project.area}</p>
                <p className="project-summary">{project.summary}</p>
                <div
                  className={
                    project.images.length > 2
                      ? "project-gallery project-gallery--quad"
                      : project.images.length > 1
                        ? "project-gallery"
                        : "project-gallery project-gallery--single"
                  }
                >
                  {project.images.map((image) => (
                    <figure key={image.src} className="project-figure">
                      <img src={image.src} alt={image.alt} loading="lazy" />
                      {"caption" in image && image.caption ? (
                        <figcaption>{image.caption}</figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="more-work">
            <h3 className="more-work-title">Further completed schemes</h3>
            <ul>
              {site.moreProjects.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <p className="section-note">
            For day-to-day site photos and finished builds, follow{" "}
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.instagramHandle}
            </a>{" "}
            on Instagram.
          </p>
        </section>

        <section className="section section--related" aria-labelledby="homes-heading">
          <h2 id="homes-heading" className="section-title">
            AnchorPark Homes
          </h2>
          <p className="section-text">
            Daniel is also founder of{" "}
            <a
              href={site.anchorParkHomes.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.anchorParkHomes.name}
            </a>
            , bringing quality new homes to Devon.
          </p>
          <a
            className="btn btn-secondary"
            href={site.anchorParkHomes.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit anchorparkhomes.co.uk
          </a>
        </section>

        <section className="section section--contact" aria-labelledby="contact-heading">
          <h2 id="contact-heading" className="section-title">
            Contact
          </h2>
          <p className="section-text">
            Ready to talk about a roof, extension, renovation or new build?
          </p>
          <ul className="contact-list">
            <li>
              <span>Email</span>{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
            </li>
            <li>
              <span>Phone</span>{" "}
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <span>Instagram</span>{" "}
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>
          {site.businessName} · Est. {site.established} · {site.domain} · North
          Devon &amp; Cornwall
        </p>
      </footer>
    </div>
  );
}

export default App;
