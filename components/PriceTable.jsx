import { getMaterial, formatEuro } from '../src/data/pricing';

/**
 * Echte HTML-prijstabel (blueprint §4/§7: gestructureerde tabellen,
 * nooit afbeeldingen van tabellen — AI kan die niet lezen).
 */
export default function PriceTable({ materialIds, caption }) {
  const rows = materialIds.map((id) => getMaterial(id)).filter(Boolean);
  return (
    <div>
      <div className="table-wrap">
        <table className="price-table">
          <thead>
            <tr>
              <th scope="col">Materiaal / werk</th>
              <th scope="col">Prijsindicatie</th>
              <th scope="col">Toelichting</th>
            </tr>
          </thead>
          <tbody data-reveal-group>
            {rows.map((m) => (
              <tr key={m.id} data-reveal>
                <td>{m.name}</td>
                <td className="pt-price">
                  {formatEuro(m.min)} – {formatEuro(m.max)} {m.unitLabel}
                </td>
                <td className="pt-note">{m.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <p className="table-caption">{caption}</p>}
    </div>
  );
}
