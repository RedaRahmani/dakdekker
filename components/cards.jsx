import Link from 'next/link';
import { ArrowUpRight, Star, PinIcon, DropIcon, WrenchIcon, BoltIcon, RoofIcon, LayersIcon, ThermoIcon, GutterIcon } from './icons.jsx';
import { routes } from '../src/data/site';
import { formatEuro } from '../src/data/pricing';

const serviceIcons = {
  daklekkage: <DropIcon />,
  dakreparatie: <WrenchIcon />,
  spoedservice: <BoltIcon />,
  'dakpannen-vervangen': <RoofIcon />,
  'bitumen-dakbedekking': <LayersIcon />,
  'epdm-dak': <LayersIcon />,
  dakisolatie: <ThermoIcon />,
  dakgoot: <GutterIcon />,
};

export function ServiceCard({ service, ...rest }) {
  const spoed = service.category === 'spoed';
  return (
    <Link className="card" href={routes.service(service.slug)} {...rest}>
      <span className={`card-ico${spoed ? ' card-ico-spoed' : ''}`}>
        {serviceIcons[service.slug] ?? <RoofIcon />}
      </span>
      <span className="card-arrow"><ArrowUpRight color="#4d5359" size={13} /></span>
      <h3>{service.name}</h3>
      <p>{service.excerpt}</p>
      <div className="card-meta">
        {formatEuro(service.price.min)} – {formatEuro(service.price.max)} {service.price.unit}
      </div>
    </Link>
  );
}

export function CityCard({ city }) {
  return (
    <Link className="card" href={routes.city(city.slug)}>
      <span className="card-ico"><PinIcon size={19} /></span>
      <span className="card-arrow"><ArrowUpRight color="#4d5359" size={13} /></span>
      <h3>Dakdekker {city.name}</h3>
      <p>Binnen 24 uur op locatie in {city.name} en omgeving · regio {city.region}.</p>
    </Link>
  );
}

export function ProjectImage({ variant, label, className = '' }) {
  // Fotoplaceholder: echte projectfoto's schuiven hier later 1-op-1 in
  // (zelfde container, aspect-ratio vast → geen layout shift).
  return (
    <div className={`project-img pi-${variant} ${className}`} role="img" aria-label={label}>
      <span className="pi-label">{label}</span>
    </div>
  );
}

export function ProjectCard({ project }) {
  return (
    <Link className="card" href={routes.project(project.slug)}>
      <ProjectImage variant={project.imageVariant} label={`${project.street}, ${project.cityName}`} />
      <h3>{project.title.split(' — ')[0]}</h3>
      <p>{project.street}, {project.cityName} · {project.surface} · {project.duration}</p>
      <div className="project-facts">
        {project.materials.slice(0, 2).map((m) => (
          <span className="fact-chip" key={m}>{m}</span>
        ))}
      </div>
    </Link>
  );
}

export function ReviewCard({ review }) {
  return (
    <article className="card review-card">
      <span className="review-stars" aria-label={`${review.rating} van 5 sterren`}>
        {Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={14} />)}
      </span>
      <blockquote>“{review.text}”</blockquote>
      <div className="review-who">
        {review.name}
        <span>{review.city} · via Google</span>
      </div>
    </article>
  );
}
