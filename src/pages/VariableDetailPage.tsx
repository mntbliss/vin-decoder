import { Link, useParams } from 'react-router-dom';
import { PageSection } from '../components/Page';
import { useVariableList } from '../hooks/useVariableList';
import { sanitizeHtml } from '../utils/html';
import { heading, muted, pageTitle } from '../styles/ui';

export default function VariableDetailPage() {
  const { variableId } = useParams<{ variableId: string }>();
  const { variables, loading, error } = useVariableList();
  const variable = variables.find((item) => String(item.ID) === String(variableId));

  return (
    <article className="grid gap-4">
      <p className="m-0">
        <Link to="/variables" className="text-sm font-medium no-underline">
          ← All variables
        </Link>
      </p>

      {error ? <p className="m-0 text-sm text-danger">{error}</p> : null}

      {loading ? <p className={muted}>Loading variable…</p> : null}

      {!loading && !variable ? (
        <PageSection>
          <h1 className={pageTitle}>Variable not found</h1>
          <p className={`${muted} mt-2 mb-0`}>There is no variable with ID {variableId}.</p>
        </PageSection>
      ) : null}

      {variable ? (
        <PageSection>
          <p className="mb-2 text-sm text-muted">{variable.GroupName || 'Vehicle variable'}</p>
          <h1 className={pageTitle}>{variable.Name}</h1>
          <dl className="my-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ['ID', variable.ID],
              ['Data type', variable.DataType || '—'],
              ['Group', variable.GroupName || '—'],
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded-xl border border-line bg-wash px-3.5 py-3">
                <dt className="text-xs uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1 mb-0 wrap-anywhere">{value}</dd>
              </div>
            ))}
          </dl>
          <h2 className={`${heading} mb-3 text-xl`}>Description</h2>
          <div
            className="rich-text text-muted"
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(variable.Description || 'No description provided.'),
            }}
          />
        </PageSection>
      ) : null}
    </article>
  );
}
