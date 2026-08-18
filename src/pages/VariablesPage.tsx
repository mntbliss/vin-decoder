import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Page, PageSection } from '../components/Page';
import { useVariableList } from '../hooks/useVariableList';
import { fieldLabel, muted, textInput, textInputIdle } from '../styles/ui';

function previewDescription(html: string | undefined): string {
  const text = (html ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  if (text.length <= 140) return text;
  return `${text.slice(0, 137)}…`;
}

export default function VariablesPage() {
  const { variables, loading, error } = useVariableList();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return variables;
    return variables.filter((item) => {
      const haystack = `${item.Name} ${item.GroupName ?? ''} ${item.ID}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, variables]);

  return (
    <Page
      title="Vehicle variables"
      help={{
        label: 'About vehicle variables',
        content:
          'Every field NHTSA can return when a VIN is decoded. Open a variable to read the full definition, data type, and group.',
      }}
    >
      {error ? <p className="m-0 text-sm text-danger">{error}</p> : null}

      <PageSection>
        <label className={fieldLabel} htmlFor="variable-search">
          Search
        </label>
        <input
          id="variable-search"
          className={`${textInput} ${textInputIdle} mb-4`}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, group, or ID"
        />

        {loading ? (
          <p className={muted}>Loading variables…</p>
        ) : !filtered.length ? (
          <p className={muted}>No variables match this search.</p>
        ) : (
          <ul className="m-0 grid list-none gap-2 p-0">
            {filtered.map((item) => (
              <li key={item.ID}>
                <Link
                  className="grid gap-1 rounded-xl border border-line bg-wash/50 px-4 py-3 text-inherit no-underline hover:border-accent"
                  to={`/variables/${item.ID}`}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium">{item.Name}</span>
                    <span className="text-sm text-muted">#{item.ID}</span>
                  </span>
                  {item.GroupName ? <span className="text-sm text-muted">{item.GroupName}</span> : null}
                  <span className="text-sm text-muted">{previewDescription(item.Description)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </PageSection>
    </Page>
  );
}
