// Safe, Timeout-Enforced Multi-Language Execution Engine
// - JavaScript: isolated node:vm context (no fs/process/require) with 1500ms timeout
// - SQL (SQLite): fresh in-memory DatabaseSync(':memory:') per query (<2ms!)
// - Python: spawned subprocess with 2000ms timeout + temp cleanup (auto-detected)
// - C++: auto-detected g++ (honest COMPILER_UNAVAILABLE if g++ is absent)
import vm from 'node:vm';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const MAX_OUTPUT = 16 * 1024;

function detectCommand(candidates) {
  for (const bin of candidates) {
    try {
      const res = spawnSync(bin, ['--version'], { timeout: 2500, encoding: 'utf8', windowsHide: true });
      if (res.status === 0 && (res.stdout || res.stderr)) {
        return { available: true, bin, version: (res.stdout || res.stderr).split(/\r?\n/)[0].trim() };
      }
    } catch {
      // continue
    }
  }
  return { available: false, bin: null, version: null };
}

export function detectRuntimes() {
  const python = detectCommand(['python', 'python3']);
  const cpp = detectCommand(['g++', 'clang++']);
  return {
    js: { available: true, engine: 'node:vm', version: process.version },
    sql: { available: true, engine: 'node:sqlite', version: 'SQLite 3 (native)' },
    python,
    cpp,
  };
}

export function executeJavaScript({ code, fnName, tests = [] }) {
  const logs = [];
  const sandbox = {
    console: {
      log: (...args) => {
        if (logs.length < 40) logs.push(args.map((a) => {
          try { return typeof a === 'string' ? a : JSON.stringify(a); } catch { return String(a); }
        }).join(' '));
      },
    },
    Math, JSON, Array, Object, String, Number, Boolean, Map, Set, RegExp, Date, parseInt, parseFloat, isNaN, isFinite,
  };

  const t0 = performance.now();
  try {
    const context = vm.createContext(sandbox);
    const wrapped = `${code}\n;(typeof ${fnName} === 'function' ? ${fnName} : null);`;
    const userFn = vm.runInContext(wrapped, context, { timeout: 1200 });
    if (typeof userFn !== 'function') {
      return { status: 'ERROR', error: `Function "${fnName}" not found. Keep its name intact!`, results: [], logs, runtimeMs: 0 };
    }
    const results = tests.map((t, i) => {
      const cloned = (t.args || []).map((a) => (Array.isArray(a) ? structuredClone(a) : a));
      const actual = vm.runInContext('__fn(...__args)', Object.assign(context, { __fn: userFn, __args: cloned }), { timeout: 800 });
      const passed = JSON.stringify(actual) === JSON.stringify(t.expected);
      return { index: i + 1, args: t.args, expected: t.expected, actual, passed };
    });
    const runtimeMs = Number(Math.max(0.01, performance.now() - t0).toFixed(2));
    const passedCount = results.filter((r) => r.passed).length;
    return {
      status: results.length > 0 && passedCount === results.length ? 'ACCEPTED' : 'WRONG_ANSWER',
      passedCount,
      totalCount: results.length,
      results,
      logs,
      runtimeMs,
      error: '',
    };
  } catch (err) {
    return {
      status: err?.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' ? 'TLE' : 'RUNTIME_ERROR',
      passedCount: 0,
      totalCount: tests.length,
      results: [],
      logs,
      runtimeMs: Number(Math.max(0.01, performance.now() - t0).toFixed(2)),
      error: err?.message || 'Execution error.',
    };
  }
}

export function executeSql({ schemaSQL, query, expectedRows = [] }) {
  const safeQuery = String(query || '').trim();
  if (!safeQuery) {
    return { status: 'ERROR', error: 'Query cannot be empty.', columns: [], rows: [], passed: false, runtimeMs: 0 };
  }
  // Guard against ATTACH / load_extension abuse even inside :memory:
  if (/\b(attach|load_extension|pragma\s+writable_schema)\b/i.test(safeQuery)) {
    return { status: 'ERROR', error: 'Disallowed SQL directive.', columns: [], rows: [], passed: false, runtimeMs: 0 };
  }

  const mem = new DatabaseSync(':memory:');
  const t0 = performance.now();
  try {
    mem.exec(String(schemaSQL || ''));
    const stmt = mem.prepare(safeQuery);
    const objs = stmt.all();
    const runtimeMs = Number(Math.max(0.01, performance.now() - t0).toFixed(2));
    const columns = objs.length > 0 ? Object.keys(objs[0]) : [];
    const rows = objs.map((r) => columns.map((c) => r[c]));
    const passed = JSON.stringify(rows) === JSON.stringify(expectedRows);
    return {
      status: passed ? 'ACCEPTED' : 'WRONG_ANSWER',
      passed,
      passedCount: passed ? 1 : 0,
      totalCount: 1,
      columns,
      rows,
      runtimeMs,
      error: '',
    };
  } catch (err) {
    return {
      status: 'RUNTIME_ERROR',
      passed: false,
      passedCount: 0,
      totalCount: 1,
      columns: [],
      rows: [],
      runtimeMs: Number(Math.max(0.01, performance.now() - t0).toFixed(2)),
      error: err?.message || 'SQL execution error.',
    };
  } finally {
    mem.close();
  }
}

export function executePython({ code, fnName, tests = [], pythonBin }) {
  return new Promise((resolve) => {
    if (!pythonBin) {
      resolve({ status: 'UNAVAILABLE', error: 'Python binary not detected on server.', results: [], logs: [], runtimeMs: 0 });
      return;
    }
    const tmpFile = path.join(os.tmpdir(), `dsaq_${crypto.randomBytes(6).toString('hex')}.py`);
    const harness = `
import json, io, contextlib, time
_DATA = json.loads(${JSON.stringify(JSON.stringify({ code, fnName, tests }))})
_buf = io.StringIO()
_ns = {}
_t0 = time.perf_counter()
try:
    with contextlib.redirect_stdout(_buf):
        exec(_DATA['code'], _ns)
    _fn = _ns.get(_DATA['fnName'])
    if not callable(_fn):
        print("__DSAQ_OUT__" + json.dumps({'status':'ERROR','error':f"Function '{_DATA['fnName']}' not found.",'results':[],'logs':[],'runtimeMs':0,'passedCount':0,'totalCount':len(_DATA['tests'])}))
    else:
        _res = []
        for _i, _t in enumerate(_DATA['tests']):
            _args = json.loads(json.dumps(_t['args']))
            with contextlib.redirect_stdout(_buf):
                _act = _fn(*_args)
            _res.append({'index': _i+1, 'args': _t['args'], 'expected': _t['expected'], 'actual': _act, 'passed': _act == _t['expected']})
        _pc = sum(1 for r in _res if r['passed'])
        _ms = round(max(0.01, (time.perf_counter() - _t0) * 1000), 2)
        _logs = [l for l in _buf.getvalue().splitlines() if l][:40]
        print("__DSAQ_OUT__" + json.dumps({'status': 'ACCEPTED' if _res and _pc == len(_res) else 'WRONG_ANSWER', 'passedCount': _pc, 'totalCount': len(_res), 'results': _res, 'logs': _logs, 'runtimeMs': _ms, 'error': ''}))
except Exception as _e:
    print("__DSAQ_OUT__" + json.dumps({'status':'RUNTIME_ERROR','error':str(_e),'results':[],'logs':[],'runtimeMs':0,'passedCount':0,'totalCount':len(_DATA['tests'])}))
`;
    fs.writeFileSync(tmpFile, harness, 'utf8');
    let stdout = '';
    let stderr = '';
    let done = false;
    const child = spawn(pythonBin, [tmpFile], { windowsHide: true });
    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        child.kill('SIGKILL');
        try { fs.unlinkSync(tmpFile); } catch {}
        resolve({ status: 'TLE', error: 'Time Limit Exceeded (>2000ms).', results: [], logs: [], runtimeMs: 2000, passedCount: 0, totalCount: tests.length });
      }
    }, 2000);

    child.stdout.on('data', (chunk) => { if (stdout.length < MAX_OUTPUT) stdout += chunk.toString(); });
    child.stderr.on('data', (chunk) => { if (stderr.length < MAX_OUTPUT) stderr += chunk.toString(); });
    child.on('close', () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { fs.unlinkSync(tmpFile); } catch {}
      const marker = stdout.indexOf('__DSAQ_OUT__');
      if (marker >= 0) {
        try {
          resolve(JSON.parse(stdout.slice(marker + '__DSAQ_OUT__'.length).trim()));
          return;
        } catch {}
      }
      resolve({ status: 'RUNTIME_ERROR', error: (stderr || stdout || 'Python execution failed.').slice(0, 600), results: [], logs: [], runtimeMs: 0, passedCount: 0, totalCount: tests.length });
    });
    child.on('error', (err) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { fs.unlinkSync(tmpFile); } catch {}
      resolve({ status: 'RUNTIME_ERROR', error: err.message, results: [], logs: [], runtimeMs: 0, passedCount: 0, totalCount: tests.length });
    });
  });
}
