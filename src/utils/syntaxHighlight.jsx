import React from 'react';

const KEYWORDS = new Set([
  'int', 'long', 'double', 'float', 'bool', 'boolean', 'char', 'string', 'String',
  'void', 'auto', 'const', 'let', 'var', 'class', 'struct', 'public', 'private',
  'return', 'if', 'else', 'elif', 'for', 'while', 'do', 'break', 'continue',
  'new', 'true', 'false', 'True', 'False', 'null', 'nullptr', 'None',
  'def', 'in', 'not', 'and', 'or', 'is', 'from', 'import', 'function', 'of',
  'vector', 'unordered_map', 'map', 'set', 'stack', 'queue', 'deque', 'priority_queue',
  'Map', 'Set', 'List', 'ArrayList', 'HashMap', 'Deque', 'ArrayDeque', 'Queue', 'Arrays',
  'Node', 'Math', 'INT_MIN', 'INT_MAX', 'Integer', 'Infinity',
]);

// Lightweight, XSS-safe tokenizer for crisp Tokyo-Night code highlighting
const TOKEN_REGEX = /(\/\/.*|#.*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

export function HighlightedCode({ code }) {
  if (!code) return null;
  const parts = String(code).split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;

        // Comments
        if (part.startsWith('//') || part.startsWith('#')) {
          return (
            <span key={idx} className="text-zinc-500 italic">
              {part}
            </span>
          );
        }
        // Strings
        if (part.startsWith('"') || part.startsWith("'")) {
          return (
            <span key={idx} className="text-emerald-300">
              {part}
            </span>
          );
        }
        // Numbers
        if (/^\d/.test(part)) {
          return (
            <span key={idx} className="text-amber-300">
              {part}
            </span>
          );
        }
        // Keywords & built-in types
        if (KEYWORDS.has(part)) {
          return (
            <span key={idx} className="text-violet-300 font-medium">
              {part}
            </span>
          );
        }
        // Function call heuristic (next token starts with "(")
        const next = parts[idx + 1] || '';
        if (/^[A-Za-z_]/.test(part) && next.trimStart().startsWith('(')) {
          return (
            <span key={idx} className="text-sky-300">
              {part}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
