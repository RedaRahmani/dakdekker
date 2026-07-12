import SiteHeader from '../../components/SiteHeader.jsx';

/** Alle subpagina's krijgen de vaste witte sticky header; de homepage
    heeft zijn eigen hero-variant en valt buiten deze route group. */
export default function SiteLayout({ children }) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
