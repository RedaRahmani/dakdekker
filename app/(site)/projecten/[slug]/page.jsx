import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '../../../../components/PageHero.jsx';
import CtaBanner from '../../../../components/CtaBanner.jsx';
import { ProjectImage, ProjectCard } from '../../../../components/cards.jsx';
import { Star } from '../../../../components/icons.jsx';
import { getProject, projectSlugs, projects } from '../../../../src/data/projects';
import { getService } from '../../../../src/data/services';
import { site, routes } from '../../../../src/data/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = `${project.title.split(' — ')[0]} in ${project.cityName} | Roofora`;
  const description = `${project.title}: ${project.surface} in ${project.duration}. Bekijk de materialen, aanpak en de review van de bewoner.`;
  return {
    title,
    description,
    alternates: { canonical: routes.project(project.slug) },
    openGraph: {
      title,
      description,
      url: `${site.url}${routes.project(project.slug)}`,
      type: 'article',
      locale: 'nl_NL',
      siteName: site.name,
    },
  };
}

export default async function ProjectDetail({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const service = getService(project.serviceSlug);
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <main>
      <PageHero
        crumbs={[{ label: 'Projecten', href: '/projecten' }, { label: `${project.street}, ${project.cityName}` }]}
        h1={project.title}
        lead={`Uitgevoerd in ${project.year} · ${project.surface} · ${project.duration}`}
        trust={false}
      />

      <section className="section section-alt">
        <div className="container split">
          <div>
            <ProjectImage
              variant={project.imageVariant}
              label={`${project.street}, ${project.cityName}`}
            />
            <div className="prose" style={{ marginTop: 26 }}>
              <h2>Het project</h2>
              {project.description.map((p, i) => <p key={i}>{p}</p>)}
              {service && (
                <p>
                  Meer weten over deze dienst? Lees alles over{' '}
                  <Link href={routes.service(service.slug)}>{service.name.toLowerCase()}</Link>{' '}
                  of bekijk de <Link href={routes.kosten(service.kostenSlug)}>actuele prijzen</Link>.
                </p>
              )}
            </div>
          </div>

          <aside>
            <div className="panel">
              <span className="wiz-step-label">Projectgegevens</span>
              <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
                <div><b style={{ fontSize: 14 }}>Locatie</b><p style={{ fontSize: 14.5, color: 'var(--ink-2)', fontWeight: 500 }}>{project.street}, {project.cityName}</p></div>
                <div><b style={{ fontSize: 14 }}>Oppervlakte</b><p style={{ fontSize: 14.5, color: 'var(--ink-2)', fontWeight: 500 }}>{project.surface}</p></div>
                <div><b style={{ fontSize: 14 }}>Doorlooptijd</b><p style={{ fontSize: 14.5, color: 'var(--ink-2)', fontWeight: 500 }}>{project.duration}</p></div>
                <div>
                  <b style={{ fontSize: 14 }}>Materialen</b>
                  <div className="project-facts">
                    {project.materials.map((m) => <span className="fact-chip" key={m}>{m}</span>)}
                  </div>
                </div>
              </div>
            </div>

            <div className="panel" style={{ marginTop: 16 }}>
              <span className="review-stars" aria-label="5 van 5 sterren">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} />)}
              </span>
              <blockquote style={{ fontSize: 15, lineHeight: 1.6, fontWeight: 500, margin: '12px 0' }}>
                “{project.reviewQuote.text}”
              </blockquote>
              <div className="review-who">{project.reviewQuote.name}</div>
            </div>

            <div style={{ marginTop: 16 }}>
              <Link className="btn btn-plan btn-block" href="/offerte">
                Ook zo'n dak? Vraag een prijs aan
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <span className="badge"><span className="badge-dot" />Meer projecten</span>
              <h2>Ander recent werk</h2>
            </div>
            <div className="grid grid-3">
              {others.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section section-alt">
        <div className="container">
          <CtaBanner variant="plan" />
        </div>
      </section>
    </main>
  );
}
