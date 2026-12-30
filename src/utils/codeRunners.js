// Lazy-loaded in-browser WASM runtimes for REAL Python (Pyodide) & SQL (sql.js / SQLite)
// Zero bytes added to the Vite bundle — loaded from jsDelivr ONLY when a user runs Python or SQL!

let pyodidePromise = null;
let sqlJsPromise = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === '1') return resolve();
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => {
      s.dataset.loaded = '1';
      resolve();
    };
    s.onerror = () => reject(new Error(`Could not load runtime from CDN (offline or blocked): ${src}`));
    document.head.appendChild(s);
  });
}

export async function getPyodide(onStatus) {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus?.('Loading Python 3.12 (Pyodide WASM, first run only)...');
      await loadScript('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
      const py = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
      });
      return py;
    })().catch((err) => {
      pyodidePromise = null;
      throw err;
    });
  }
  return pyodidePromise;
}

export async function runPythonTests(code, fnName, tests, onStatus) {
  const py = await getPyodide(onStatus);
  const payload = JSON.stringify({ code, fnName, tests });
  py.globals.set('_dsa_payload', payload);
  const jsonOut = await py.runPythonAsync(`
import json, io, contextlib, time
data = json.loads(_dsa_payload)
buf = io.StringIO()
ns = {}
t0 = time.perf_counter()
with contextlib.redirect_stdout(buf):
    exec(data['code'], ns)
fn = ns.get(data['fnName'])
if not callable(fn):
    out = {'error': f"Could not find function '{data['fnName']}'. Keep its name intact!", 'logs': [], 'results': [], 'ms': '0.00'}
else:
    results = []
    for i, t in enumerate(data['tests']):
        args = json.loads(json.dumps(t['args']))
        with contextlib.redirect_stdout(buf):
            actual = fn(*args)
        passed = actual == t['expected']
        results.append({'index': i + 1, 'args': t['args'], 'expected': t['expected'], 'actual': actual, 'passed': passed})
    ms = f"{max(0.01, (time.perf_counter() - t0) * 1000):.2f}"
    out = {'error': '', 'logs': [l for l in buf.getvalue().splitlines() if l], 'results': results, 'ms': ms}
json.dumps(out)
`);
  return JSON.parse(jsonOut);
}

export async function getSqlJs(onStatus) {
  if (!sqlJsPromise) {
    sqlJsPromise = (async () => {
      onStatus?.('Loading SQLite engine (sql.js WASM, first run only)...');
      await loadScript('https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js');
      return window.initSqlJs({
        locateFile: (file) => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`,
      });
    })().catch((err) => {
      sqlJsPromise = null;
      throw err;
    });
  }
  return sqlJsPromise;
}

export async function runSqliteQuery(schemaSQL, userSQL, expectedRows, onStatus) {
  const SQL = await getSqlJs(onStatus);
  const db = new SQL.Database();
  try {
    db.exec(schemaSQL);
    const t0 = performance.now();
    const res = db.exec(userSQL);
    const ms = Math.max(0.01, performance.now() - t0).toFixed(2);
    if (!res.length) {
      return { columns: [], rows: [], ms, passed: expectedRows.length === 0, error: '' };
    }
    const { columns, values } = res[res.length - 1];
    const passed = JSON.stringify(values) === JSON.stringify(expectedRows);
    return { columns, rows: values, ms, passed, error: '' };
  } finally {
    db.close();
  }
}
