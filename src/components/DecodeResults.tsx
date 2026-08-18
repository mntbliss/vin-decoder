import { Link } from 'react-router-dom';
import type { VinDecodeResult } from '../types';
import { muted } from '../styles/ui';

type DecodeResultsProps = {
  results: VinDecodeResult[];
};

export default function DecodeResults({ results }: DecodeResultsProps) {
  if (!results.length) {
    return <p className={`${muted} mb-0`}>No filled values were returned for this VIN.</p>;
  }

  return (
    <div>
      <ul className="m-0 grid list-none gap-0 divide-y divide-line overflow-hidden rounded-xl border border-line p-0 sm:hidden">
        {results.map((item) => (
          <li key={`${item.VariableId}-${item.Variable}`} className="grid gap-0.5 px-3.5 py-3">
            <Link
              className="font-medium text-ink no-underline hover:text-accent-dark hover:underline"
              to={`/variables/${item.VariableId}`}
            >
              {item.Variable}
            </Link>
            <span className="wrap-anywhere text-muted">{item.Value}</span>
          </li>
        ))}
      </ul>

      <div
        className="hidden overflow-x-auto rounded-xl border border-line sm:block"
        role="region"
        aria-label="Decoded VIN results"
        tabIndex={0}
      >
        <table className="w-full min-w-[28rem] border-collapse">
          <thead>
            <tr>
              <th
                scope="col"
                className="bg-wash px-3.5 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted"
              >
                Variable
              </th>
              <th
                scope="col"
                className="bg-wash px-3.5 py-2.5 text-left text-xs font-medium uppercase tracking-wider text-muted"
              >
                Value
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((item) => (
              <tr key={`${item.VariableId}-${item.Variable}`} className="border-t border-line">
                <td className="px-3.5 py-2.5 align-top">
                  <Link
                    className="font-medium text-ink no-underline hover:text-accent-dark hover:underline"
                    to={`/variables/${item.VariableId}`}
                  >
                    {item.Variable}
                  </Link>
                </td>
                <td className="px-3.5 py-2.5 align-top wrap-anywhere text-muted">{item.Value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
