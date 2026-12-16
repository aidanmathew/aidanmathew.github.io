// Runs visitors' SQL in the browser with SQLite compiled to WebAssembly (sql.js).
// Nothing loads until the first query, so the homepage stays light.

const DATA_URL = `${process.env.PUBLIC_URL}/data/chess-lakehouse.json`

// The intro query on the homepage reads this table.
const ENGINEERS = {
  columns: ['name', 'role', 'stack'],
  rows: [
    [
      'Aidan Mathew',
      'Associate Data Engineer',
      'Azure, Synapse, Databricks, Power BI, Postman',
    ],
  ],
}

let enginePromise

async function loadEngineOnce() {
  const [{ default: initSqlJs }, { default: wasmUrl }] = await Promise.all([
    import('sql.js'),
    import('sql.js/dist/sql-wasm-browser.wasm'),
  ])
  const [SQL, data] = await Promise.all([
    initSqlJs({ locateFile: () => wasmUrl }),
    fetch(DATA_URL).then((response) => {
      if (!response.ok)
        throw new Error(`Could not load data (${response.status})`)
      return response.json()
    }),
  ])
  return { SQL, data }
}

export function loadEngine() {
  if (!enginePromise) {
    enginePromise = loadEngineOnce()
    // Let a later click retry after a network failure.
    enginePromise.catch(() => {
      enginePromise = undefined
    })
  }
  return enginePromise
}

function quoteIdentifier(name) {
  return `"${String(name).replace(/"/g, '""')}"`
}

function createTable(db, name, { columns, rows }) {
  db.run(
    `CREATE TABLE ${quoteIdentifier(name)} (${columns.map(quoteIdentifier).join(', ')})`
  )
  const insert = db.prepare(
    `INSERT INTO ${quoteIdentifier(name)} VALUES (${columns.map(() => '?').join(', ')})`
  )
  try {
    rows.forEach((row) => insert.run(row))
  } finally {
    insert.free()
  }
}

// Runs `sql` against a fresh database, so a visitor's DROP or DELETE never
// affects the next query. Returns the last result set.
export async function runQuery(sql) {
  const { SQL, data } = await loadEngine()
  const db = new SQL.Database()
  try {
    db.run('BEGIN')
    createTable(db, 'engineers', ENGINEERS)
    Object.entries(data.tables).forEach(([name, table]) =>
      createTable(db, name, table)
    )
    db.run('COMMIT')
    const results = db.exec(sql)
    const last = results[results.length - 1]
    return last
      ? { columns: last.columns, rows: last.values }
      : { columns: [], rows: [] }
  } finally {
    db.close()
  }
}

export async function loadManifest() {
  const { data } = await loadEngine()
  return data.manifest
}
