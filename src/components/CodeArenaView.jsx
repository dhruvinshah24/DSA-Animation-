import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Terminal,
  Lightbulb,
  Clock,
  Sparkles,
  Eye,
  EyeOff,
  ExternalLink,
  Copy,
  Check,
  Database,
  Loader2,
  Save,
} from 'lucide-react';
import { ARENA_CHALLENGES, SQL_SANDBOX_PROBLEMS } from '../data/arenaChallenges';
import { runPythonTests, runSqliteQuery } from '../utils/codeRunners';
import { api } from '../utils/apiClient';
import { HighlightedCode } from '../utils/syntaxHighlight';
import { fireCelebration } from '../hooks/useProgress';
import { sfx } from '../utils/soundFx';

const LANGS = [
  { id: 'python', label: 'Python', ext: 'py', badge: 'LIVE WASM' },
  { id: 'sql', label: 'SQL', ext: 'sql', badge: 'LIVE SQLite' },
  { id: 'cpp', label: 'C++', ext: 'cpp', badge: 'EDITORIAL' },
  { id: 'js', label: 'JS', ext: 'js', badge: 'INSTANT' },
];

const DRAFT_PREFIX = 'dsa_quest_draft_v1_';
const readDraft = (key, fallback) => {
  try {
    const saved = localStorage.getItem(DRAFT_PREFIX + key);
    return saved !== null ? saved : fallback;
  } catch {
    return fallback;
  }
};

export function CodeArenaView({ onSolveChallenge, apiStatus, user }) {
  const [lang, setLang] = useState('python');
  const [selectedId, setSelectedId] = useState(ARENA_CHALLENGES[0].id);
  const [sqlSelectedId, setSqlSelectedId] = useState(SQL_SANDBOX_PROBLEMS[0].id);
  const [code, setCode] = useState(() => readDraft(`python:${ARENA_CHALLENGES[0].id}`, ARENA_CHALLENGES[0].starter.python));
  const [results, setResults] = useState(null);
  const [sqlOut, setSqlOut] = useState(null);
  const [logs, setLogs] = useState([]);
  const [runtimeMs, setRuntimeMs] = useState(null);
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [execEngine, setExecEngine] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [showSubs, setShowSubs] = useState(false);
  const [customArgsText, setCustomArgsText] = useState('');
  const [customResult, setCustomResult] = useState(null);
  const preRef = useRef(null);
  const gutterRef = useRef(null);

  const isSql = lang === 'sql';
  const ch = ARENA_CHALLENGES.find((c) => c.id === selectedId) || ARENA_CHALLENGES[0];
  const sqlCh = SQL_SANDBOX_PROBLEMS.find((c) => c.id === sqlSelectedId) || SQL_SANDBOX_PROBLEMS[0];
  const activeStarter = isSql ? sqlCh.starter : ch.starter[lang];
  const activeSolution = isSql ? sqlCh.solution : ch.solution[lang];
  const activeTitle = isSql ? sqlCh.title : ch.title;
  const draftKey = isSql ? `sql:${sqlCh.id}` : `${lang}:${ch.id}`;

  useEffect(() => {
    setCode(readDraft(draftKey, activeStarter));
    setResults(null);
    setSqlOut(null);
    setLogs([]);
    setError('');
    setStatusMsg('');
    setRuntimeMs(null);
    setShowHint(false);
    setShowSolution(false);
    setExecEngine('');
    setCustomResult(null);
    setCustomArgsText(isSql ? '' : JSON.stringify(ch.tests[0].args));
    if (user && apiStatus?.online) {
      api.getSubmissions(isSql ? sqlCh.id : ch.id).then((res) => {
        if (res.ok) setSubmissions(res.data.submissions || []);
      });
    } else {
      setSubmissions([]);
    }
  }, [draftKey, activeStarter, user, apiStatus?.online, isSql, sqlCh.id, ch.id]);

  // Auto-save code drafts to localStorage
  useEffect(() => {
    const id = setTimeout(() => {
      try {
        if (code !== activeStarter) {
          localStorage.setItem(DRAFT_PREFIX + draftKey, code);
          setDraftSaved(true);
          setTimeout(() => setDraftSaved(false), 1100);
        }
      } catch {
        // Ignore storage errors
      }
    }, 450);
    return () => clearTimeout(id);
  }, [code, draftKey, activeStarter]);

  const syncScroll = (e) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.target.scrollTop;
      preRef.current.scrollLeft = e.target.scrollLeft;
    }
    if (gutterRef.current) {
      gutterRef.current.scrollTop = e.target.scrollTop;
    }
  };

  const handleCopy = (text) => {
    try {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const runCustomCase = async () => {
    if (isSql || lang === 'cpp') return;
    setCustomResult(null);
    let parsedArgs;
    try {
      parsedArgs = JSON.parse(customArgsText);
      if (!Array.isArray(parsedArgs)) throw new Error('Input must be a JSON array of arguments, e.g. [[2,7,11], 9].');
    } catch (e) {
      setCustomResult({ error: e.message || 'Invalid JSON arguments.' });
      return;
    }
    try {
      const refFn = new Function(`${ch.solution.js}\nreturn ${ch.fnName};`)();
      const expected = refFn(...parsedArgs.map((a) => (Array.isArray(a) ? structuredClone(a) : a)));
      const oneTest = [{ args: parsedArgs, expected }];
      if (lang === 'js') {
        const userFn = new Function(`${code}\nreturn ${ch.fnName};`)();
        const actual = userFn(...parsedArgs.map((a) => (Array.isArray(a) ? structuredClone(a) : a)));
        const passed = JSON.stringify(actual) === JSON.stringify(expected);
        setCustomResult({ passed, actual, expected });
        if (passed) sfx.success(); else sfx.error();
      } else if (lang === 'python') {
        setRunning(true);
        const out = await runPythonTests(code, ch.pyFn, oneTest, setStatusMsg);
        setStatusMsg('');
        setRunning(false);
        if (out.error) setCustomResult({ error: out.error });
        else {
          const r = out.results?.[0];
          setCustomResult({ passed: Boolean(r?.passed), actual: r?.actual, expected });
          if (r?.passed) sfx.success(); else sfx.error();
        }
      }
    } catch (e) {
      setRunning(false);
      setCustomResult({ error: e?.message || 'Error executing custom input.' });
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(DRAFT_PREFIX + draftKey);
    } catch {
      // Ignore
    }
    setCode(activeStarter);
    setResults(null);
    setSqlOut(null);
    setError('');
    setStatusMsg('');
  };

  const runCode = async () => {
    setError('');
    setLogs([]);
    setResults(null);
    setSqlOut(null);
    setStatusMsg('');

    if (lang === 'cpp') {
      handleCopy(code);
      setStatusMsg('C++ copied! Browsers cannot compile g++ locally — click "Compile on Godbolt" to run natively.');
      return;
    }

    setRunning(true);
    setExecEngine('');
    try {
      const canUseServer = Boolean(apiStatus?.online) && (
        lang === 'js' ||
        lang === 'sql' ||
        (lang === 'python' && apiStatus?.runtimes?.python?.available)
      );

      if (canUseServer) {
        const res = await api.executeCode({
          problemId: isSql ? sqlCh.id : ch.id,
          lang,
          code,
          fnName: isSql ? undefined : (lang === 'python' ? ch.pyFn : ch.fnName),
          tests: isSql ? undefined : ch.tests,
          schemaSQL: isSql ? sqlCh.schemaSQL : undefined,
          expectedRows: isSql ? sqlCh.expectedRows : undefined,
        });
        if (res.ok) {
          const out = res.data;
          setExecEngine('SERVER');
          setRuntimeMs(String(out.runtimeMs ?? '0.10'));
          if (out.error) setError(out.error);
          if (isSql) {
            setSqlOut(out);
            if (out.passed) {
              sfx.success();
              fireCelebration(true);
              onSolveChallenge?.(`arena-${sqlCh.id}`, sqlCh.difficulty, true);
            } else {
              sfx.error();
            }
          } else {
            setLogs(out.logs || []);
            setResults(out.results || []);
            if (out.status === 'ACCEPTED') {
              sfx.success();
              fireCelebration(true);
              onSolveChallenge?.(`arena-${ch.id}`, ch.difficulty, true);
            } else {
              sfx.error();
            }
          }
          if (user) {
            api.getSubmissions(isSql ? sqlCh.id : ch.id).then((sr) => {
              if (sr.ok) setSubmissions(sr.data.submissions || []);
            });
          }
          return;
        }
      }

      if (lang === 'js') {
        setExecEngine('LOCAL JS');
        const captured = [];
        const mockConsole = {
          log: (...args) => captured.push(args.map((a) => JSON.stringify(a)).join(' ')),
        };
        const t0 = performance.now();
        const factory = new Function('console', `${code}\nreturn typeof ${ch.fnName} === 'function' ? ${ch.fnName} : null;`);
        const userFn = factory(mockConsole);
        if (!userFn) {
          setError(`Could not find function "${ch.fnName}". Keep its name intact!`);
          return;
        }
        const out = ch.tests.map((t, i) => {
          const cloned = t.args.map((a) => (Array.isArray(a) ? [...a] : a));
          const actual = userFn(...cloned);
          return { index: i + 1, args: t.args, expected: t.expected, actual, passed: JSON.stringify(actual) === JSON.stringify(t.expected) };
        });
        setRuntimeMs(Math.max(0.01, performance.now() - t0).toFixed(2));
        setLogs(captured);
        setResults(out);
        if (out.every((r) => r.passed)) {
          sfx.success();
          fireCelebration(true);
          onSolveChallenge?.(`arena-${ch.id}`, ch.difficulty, true);
        } else {
          sfx.error();
        }
      } else if (lang === 'python') {
        const out = await runPythonTests(code, ch.pyFn, ch.tests, setStatusMsg);
        setStatusMsg('');
        if (out.error) {
          setError(out.error);
          return;
        }
        setRuntimeMs(out.ms);
        setLogs(out.logs || []);
        setResults(out.results || []);
        if (out.results?.length && out.results.every((r) => r.passed)) {
          sfx.success();
          fireCelebration(true);
          onSolveChallenge?.(`arena-${ch.id}`, ch.difficulty, true);
        } else {
          sfx.error();
        }
      } else if (lang === 'sql') {
        const out = await runSqliteQuery(sqlCh.schemaSQL, code, sqlCh.expectedRows, setStatusMsg);
        setStatusMsg('');
        setRuntimeMs(out.ms);
        setSqlOut(out);
        if (out.passed) {
          sfx.success();
          fireCelebration(true);
          onSolveChallenge?.(`arena-${sqlCh.id}`, sqlCh.difficulty, true);
        } else {
          sfx.error();
        }
      }
    } catch (err) {
      setStatusMsg('');
      setError(err?.message || 'Runtime error while executing code.');
    } finally {
      setRunning(false);
    }
  };

  const allPassed = isSql ? sqlOut?.passed : (results && results.every((r) => r.passed));
  const currentExt = LANGS.find((l) => l.id === lang)?.ext || 'py';
  const lineCount = Math.max(18, code.split('\n').length + 1);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      {/* Header + Language Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
            Syntax-Highlighted IDE · Auto-Saved Drafts
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight hero-glow-text">
            Code Arena
          </h1>
          <p className="text-[13px] text-zinc-400 mt-0.5 max-w-2xl">
            Solve blank starter stubs in <strong className="text-zinc-200">Python (Pyodide WASM)</strong>, <strong className="text-zinc-200">SQL (SQLite WASM)</strong>, <strong className="text-zinc-200">JS (Instant)</strong>, or draft <strong className="text-zinc-200">C++</strong> with hidden editorial solutions.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.09] bg-[#0e121b] p-1">
          {LANGS.map((l) => {
            const active = lang === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => setLang(l.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="arenaLangPill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-sky-500/20 border border-sky-400/50"
                  />
                )}
                <span className="relative z-10">{l.label}</span>
                <span className={`relative z-10 font-mono text-[9px] px-1 rounded ${active ? 'bg-sky-400/20 text-sky-200' : 'bg-white/[0.06] text-zinc-500'}`}>
                  {l.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Problem Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(isSql ? SQL_SANDBOX_PROBLEMS : ARENA_CHALLENGES).map((item) => {
          const active = item.id === (isSql ? sqlCh.id : ch.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (isSql ? setSqlSelectedId(item.id) : setSelectedId(item.id))}
              className={`shrink-0 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-sky-400/55 bg-sky-500/15 text-white shadow-[0_0_20px_-8px_rgba(56,189,248,0.6)]'
                  : 'border-white/[0.08] bg-[#0e121b] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span>{item.title}</span>
              <span className={`text-[10px] font-mono ${item.difficulty === 'Easy' ? 'text-emerald-400' : item.difficulty === 'Hard' ? 'text-rose-400' : 'text-amber-400'}`}>
                {item.difficulty}
              </span>
            </button>
          );
        })}
      </div>

      {/* Split IDE */}
      <div className="grid grid-cols-1 xl:grid-cols-[0.86fr_1.14fr] gap-5 items-start">
        {/* LEFT: Prompt, Editorial Solution Toggle & Results */}
        <div className="space-y-4">
          <div className="studio-card rounded-2xl p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-white">{activeTitle}</h2>
              <span className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-sky-300">
                {isSql ? 'SQLite 3' : lang === 'python' ? `${ch.pyFn}()` : `${ch.fnName}()`}
              </span>
            </div>
            <p className="text-[13.5px] leading-relaxed text-zinc-300">
              {isSql ? sqlCh.prompt : ch.prompt}
            </p>

            {isSql && (
              <pre className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#05070c] p-3 font-mono text-[11px] text-zinc-400 leading-5">
                <code><HighlightedCode code={sqlCh.schemaSQL} /></code>
              </pre>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {!isSql && (
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {showHint ? 'Hide Hint' : 'Show Hint'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 hover:text-violet-200"
              >
                {showSolution ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showSolution ? 'Hide Editorial Solution' : `Show ${LANGS.find((l) => l.id === lang)?.label} Solution`}
              </button>
            </div>

            {showHint && !isSql && (
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/[0.07] p-3 text-xs leading-relaxed text-amber-100">
                {ch.hint}
              </div>
            )}

            {showSolution && (
              <div className="rounded-xl border border-violet-400/35 bg-[#05070c] overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-violet-500/12 px-3 py-1.5 text-[11px] font-bold text-violet-200">
                  <span>Optimal Editorial Solution ({LANGS.find((l) => l.id === lang)?.label})</span>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setCode(activeSolution)} className="text-sky-300 hover:text-white">
                      Load into Editor
                    </button>
                    <button type="button" onClick={() => handleCopy(activeSolution)} className="inline-flex items-center gap-1 text-zinc-300 hover:text-white">
                      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                    </button>
                  </div>
                </div>
                <pre className="p-3 overflow-x-auto font-mono text-[12px] leading-5 text-zinc-200">
                  <code><HighlightedCode code={activeSolution} /></code>
                </pre>
              </div>
            )}
          </div>

          {/* Test / Query Output Panel */}
          <div className="studio-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                {isSql ? <Database className="h-3.5 w-3.5" /> : <Terminal className="h-3.5 w-3.5" />}
                {isSql ? 'SQL Query Output' : 'Test Cases'}
              </span>
              {runtimeMs && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                  {execEngine && (
                    <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${execEngine === 'SERVER' ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/35' : 'bg-white/[0.06] text-zinc-400'}`}>
                      {execEngine}
                    </span>
                  )}
                  <Clock className="h-3 w-3" /> {runtimeMs} ms
                </span>
              )}
            </div>

            {statusMsg && (
              <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3 font-mono text-xs text-sky-200 flex items-center gap-2">
                {running && <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />}
                <span>{statusMsg}</span>
              </div>
            )}

            {error && (
              <div className="rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-200 break-words">
                Error: {error}
              </div>
            )}

            {allPassed && (
              <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-bold text-emerald-200 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                {isSql ? 'Exact result table MATCH! Clean SQL!' : `All ${results.length} test cases PASSED!`}
              </div>
            )}

            {isSql ? (
              sqlOut ? (
                <div className="space-y-3">
                  <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                    <table className="w-full border-collapse font-mono text-xs">
                      <thead>
                        <tr className="bg-white/[0.05] text-left text-[10px] uppercase text-zinc-400">
                          {sqlOut.columns.map((c) => (
                            <th key={c} className="px-3 py-2 border-b border-white/[0.08]">{c}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlOut.rows.length === 0 ? (
                          <tr><td colSpan={Math.max(1, sqlOut.columns.length)} className="px-3 py-3 text-zinc-500 italic">0 rows returned</td></tr>
                        ) : (
                          sqlOut.rows.map((row, ri) => (
                            <tr key={ri} className="border-b border-white/[0.05] text-zinc-200">
                              {row.map((val, ci) => (
                                <td key={ci} className="px-3 py-1.5">{val === null ? 'NULL' : String(val)}</td>
                              ))}
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                  {!sqlOut.passed && (
                    <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-2.5 font-mono text-[11px] text-rose-200">
                      Expected rows: {JSON.stringify(sqlCh.expectedRows)}
                    </div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-white/[0.1] bg-[#070a11] p-4 text-center text-xs text-zinc-500 font-mono">
                  Hit <strong className="text-zinc-300">Run SQL</strong> to execute against live SQLite 3.
                </div>
              )
            ) : (
              <div className="space-y-2">
                {ch.tests.map((t, idx) => {
                  const res = results?.[idx];
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 font-mono text-xs space-y-1 ${
                        !res
                          ? 'border-white/[0.06] bg-[#070a11]'
                          : res.passed
                          ? 'border-emerald-400/35 bg-emerald-500/[0.07]'
                          : 'border-rose-400/35 bg-rose-500/[0.07]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-400">Case {idx + 1}</span>
                        {res && (
                          res.passed
                            ? <span className="inline-flex items-center gap-1 text-emerald-300 font-bold"><CheckCircle2 className="h-3.5 w-3.5" /> PASS</span>
                            : <span className="inline-flex items-center gap-1 text-rose-300 font-bold"><XCircle className="h-3.5 w-3.5" /> FAIL</span>
                        )}
                      </div>
                      <div className="text-zinc-300 break-all">in: {JSON.stringify(t.args)}</div>
                      <div className="text-emerald-300/90">expected: {JSON.stringify(t.expected)}</div>
                      {res && !res.passed && (
                        <div className="text-rose-300">actual: {JSON.stringify(res.actual)}</div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {logs.length > 0 && (
              <div className="rounded-xl border border-white/[0.07] bg-[#05070c] p-3 font-mono text-[11px] text-sky-300 space-y-1">
                <div className="text-zinc-500 uppercase text-[10px]">stdout</div>
                {logs.map((l, i) => <div key={i}>{l}</div>)}
              </div>
            )}

            {!isSql && lang !== 'cpp' && (
              <div className="pt-2 border-t border-white/[0.07] space-y-2">
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                  + Custom Test Case (Auto-Checked vs Optimal)
                </div>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={customArgsText}
                    onChange={(e) => setCustomArgsText(e.target.value)}
                    placeholder='[[2,7,11,15], 9]'
                    className="flex-1 min-w-[160px] rounded-lg border border-white/[0.1] bg-[#05070c] px-2.5 py-1.5 font-mono text-[11px] text-zinc-100 focus:border-sky-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={running}
                    onClick={runCustomCase}
                    className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 font-mono text-[11px] font-bold text-sky-200 hover:bg-sky-500/25 disabled:opacity-50"
                  >
                    Run Custom
                  </button>
                </div>
                {customResult && (
                  customResult.error ? (
                    <div className="rounded-lg border border-rose-400/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-[11px] text-rose-200">{customResult.error}</div>
                  ) : (
                    <div className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] ${customResult.passed ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200' : 'border-rose-400/35 bg-rose-500/10 text-rose-200'}`}>
                      {customResult.passed ? 'PASS ✓' : 'FAIL ✕'} · actual: {JSON.stringify(customResult.actual)} · expected: {JSON.stringify(customResult.expected)}
                    </div>
                  )
                )}
              </div>
            )}

            {user && submissions.length > 0 && (
              <div className="pt-2 border-t border-white/[0.07] space-y-2">
                <button
                  type="button"
                  onClick={() => setShowSubs((s) => !s)}
                  className="text-[11px] font-mono font-bold text-sky-300 hover:text-white"
                >
                  {showSubs ? 'Hide' : 'View'} Server Submission History ({submissions.length})
                </button>
                {showSubs && (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {submissions.map((sub) => (
                      <div key={sub.id} className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.06] bg-[#070a11] px-2.5 py-1.5 font-mono text-[10.5px]">
                        <span className={sub.status === 'ACCEPTED' ? 'text-emerald-300 font-bold' : 'text-rose-300'}>
                          {sub.status} · {sub.lang.toUpperCase()} · {sub.runtime_ms}ms
                        </span>
                        <button type="button" onClick={() => setCode(sub.code)} className="text-sky-300 hover:text-white">
                          Load
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Live Syntax-Highlighted Overlay Code Editor */}
        <div className="rounded-2xl border border-white/[0.11] bg-[#05070c] overflow-hidden shadow-[0_24px_70px_-24px_rgba(0,0,0,0.95)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#0b0e17] px-4 py-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
              <span className="ml-2 text-zinc-200 font-semibold">{isSql ? sqlCh.id : ch.id}.{currentExt}</span>
              {draftSaved && (
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400/90 ml-1">
                  <Save className="h-2.5 w-2.5" /> Saved
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.09] px-2.5 py-1 text-[11px] text-zinc-400 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
              {lang === 'cpp' && (
                <a
                  href="https://www.programiz.com/cpp-programming/online-compiler/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-[11px] font-bold text-sky-200 hover:bg-sky-500/25"
                >
                  External Compiler <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <button
                type="button"
                disabled={running}
                onClick={runCode}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 px-3.5 py-1.5 text-xs font-extrabold text-[#061311] hover:brightness-110 disabled:opacity-60 transition-all shadow-[0_0_20px_-6px_rgba(52,211,153,0.7)]"
              >
                {running ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3 fill-current" />}
                {lang === 'cpp' ? 'Copy C++' : lang === 'sql' ? 'Run SQL' : lang === 'python' ? 'Run Python' : 'Run Tests'}
              </button>
            </div>
          </div>

          <div className="relative flex font-mono text-[13px] leading-6 h-[440px]">
            {/* Synchronized Line-Number Gutter */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="select-none py-5 pl-3 pr-3 text-right text-zinc-600 border-r border-white/[0.06] bg-[#070a12] shrink-0 overflow-hidden"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            {/* Syntax-Highlighted Backdrop + Transparent Caret Textarea */}
            <div className="relative flex-1 min-w-0 overflow-hidden">
              <pre
                ref={preRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-0 py-5 px-4 font-mono text-[13px] leading-6 whitespace-pre overflow-hidden text-zinc-100"
              >
                <code>
                  {code.split('\n').map((line, i) => (
                    <div key={i}><HighlightedCode code={line || ' '} /></div>
                  ))}
                </code>
              </pre>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={syncScroll}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    runCode();
                    return;
                  }
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const { selectionStart, selectionEnd, value } = e.target;
                    const indent = lang === 'python' ? '    ' : '  ';
                    const next = value.slice(0, selectionStart) + indent + value.slice(selectionEnd);
                    setCode(next);
                    requestAnimationFrame(() => {
                      e.target.selectionStart = e.target.selectionEnd = selectionStart + indent.length;
                    });
                  }
                }}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                className="ide-overlay-textarea relative z-10 h-full w-full py-5 px-4 font-mono text-[13px] leading-6 whitespace-pre overflow-auto resize-none focus:outline-none"
                aria-label={`Code editor for ${activeTitle}`}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#0a0d14] px-4 py-2 text-[11px] text-zinc-500 font-mono">
            <span>
              {lang === 'cpp'
                ? 'Live syntax highlight · Copy + External Compile ready'
                : lang === 'python'
                ? 'Tab = 4 spaces · Auto-saved draft · Pyodide WASM'
                : lang === 'sql'
                ? 'Live syntax highlight · Real SQLite 3 (sql.js WASM)'
                : 'Tab = 2 spaces · console.log(...) supported'}
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <kbd className="kbd-pill">Ctrl</kbd>+<kbd className="kbd-pill">Enter</kbd> Run
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
