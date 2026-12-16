import React, { useCallback, useEffect, useRef, useState } from 'react'
import { runQuery } from '../lib/sqlEngine'
import { EXAMPLES } from './sqlExamples'

const AUTO_RUN_MS = 10000
const MAX_ROWS = 50
const LAKEHOUSE_URL = 'https://github.com/aidanmathew/chess-lakehouse'

function formatCell(value) {
  if (value === null || value === undefined) return 'NULL'
  if (typeof value === 'number' && Number.isInteger(value)) {
    return value.toLocaleString('en-US')
  }
  return String(value)
}

function SqlTerminal() {
  const [query, setQuery] = useState(EXAMPLES[0].sql)
  const [activeExample, setActiveExample] = useState(EXAMPLES[0].id)
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [elapsedMs, setElapsedMs] = useState(0)
  const touched = useRef(false)

  const run = useCallback(async (sql) => {
    touched.current = true
    setStatus('running')
    setError('')
    const started = performance.now()
    try {
      const output = await runQuery(sql)
      setResult(output)
      setElapsedMs(Math.round(performance.now() - started))
      setStatus('done')
    } catch (err) {
      setResult(null)
      setError(err.message || String(err))
      setStatus('error')
    }
  }, [])

  // Run the intro query on its own if the visitor has not interacted yet.
  useEffect(() => {
    const id = setTimeout(() => {
      if (!touched.current) run(EXAMPLES[0].sql)
    }, AUTO_RUN_MS)
    return () => clearTimeout(id)
  }, [run])

  const chooseExample = (example) => {
    setActiveExample(example.id)
    setQuery(example.sql)
    run(example.sql)
  }

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      run(query)
    }
  }

  const rows = result ? result.rows : []
  // Right-align a column when every value in it is a number.
  const numericColumns = result
    ? result.columns.map((_, index) =>
        rows.every(
          (row) => row[index] === null || typeof row[index] === 'number'
        )
      )
    : []

  return (
    <section className="sql-terminal" aria-label="SQL playground">
      <div className="sql-bar">
        <span className="sql-title">lakehouse.sql</span>
        <button
          type="button"
          className="sql-run"
          onClick={() => run(query)}
          disabled={status === 'running'}
        >
          {status === 'running' ? 'Running...' : 'Run query'}
        </button>
      </div>

      <div className="sql-examples" role="group" aria-label="Example queries">
        {EXAMPLES.map((example) => (
          <button
            key={example.id}
            type="button"
            className="sql-example"
            aria-pressed={activeExample === example.id}
            onClick={() => chooseExample(example)}
            disabled={status === 'running'}
          >
            {example.label}
          </button>
        ))}
      </div>

      <label className="sr-only" htmlFor="sql-editor">
        SQL query. Press Control or Command and Enter to run.
      </label>
      <textarea
        id="sql-editor"
        className="sql-query"
        value={query}
        onChange={(event) => {
          touched.current = true
          setActiveExample(null)
          setQuery(event.target.value)
        }}
        onKeyDown={onKeyDown}
        spellCheck={false}
        wrap="off"
        rows={Math.min(Math.max(query.split('\n').length, 3), 12)}
      />

      <div className="sql-result" aria-live="polite">
        {status === 'done' && result.columns.length > 0 && (
          <div className="sql-table-wrap">
            <table>
              <caption className="sr-only">Query result</caption>
              <thead>
                <tr>
                  {result.columns.map((column, index) => (
                    <th
                      key={column}
                      scope="col"
                      className={numericColumns[index] ? 'sql-num' : undefined}
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {/* Result rows have no id; their order never changes. */}
                {rows.slice(0, MAX_ROWS).map((row, index) => (
                  <tr key={index}>
                    {row.map((value, column) => (
                      <td
                        key={column}
                        className={
                          numericColumns[column] ? 'sql-num' : undefined
                        }
                      >
                        {formatCell(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {status === 'idle' && (
          <p className="sql-status">
            Press Run query, or pick an example. The chess tables hold
            aggregates of 2.9 million Lichess games.
          </p>
        )}
        {status === 'running' && <p className="sql-status">Executing...</p>}
        {status === 'done' && (
          <p className="sql-status">
            {rows.length > MAX_ROWS
              ? `Showing ${MAX_ROWS} of ${rows.length} rows`
              : `${rows.length} ${rows.length === 1 ? 'row' : 'rows'} returned`}{' '}
            in {elapsedMs} ms
          </p>
        )}
        {status === 'error' && (
          <p className="sql-status sql-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <p className="sql-footnote">
        Tables: engineers, gold_speed_trends, gold_rating_gap,
        gold_opening_stats. Built by{' '}
        <a href={LAKEHOUSE_URL} target="_blank" rel="noopener noreferrer">
          chess-lakehouse
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        . Runs in your browser with SQLite.
      </p>
    </section>
  )
}

export default SqlTerminal
