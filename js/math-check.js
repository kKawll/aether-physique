// Smart math answer normalization, numeric evaluation, and KaTeX rendering helper
window.MathUtils = (function() {
  // Normalize a student answer string for flexible comparison
  function normalizeStr(raw) {
    if (raw == null) return "";
    return String(raw)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/,/g, ".")
      .replace(/−|–|—/g, "-")
      .replace(/×|·|\*/g, "*")
      .replace(/÷/g, "/")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/π/g, "pi")
      .replace(/√\(([^)]+)\)/g, "sqrt($1)")
      .replace(/√([0-9a-z]+)/g, "sqrt($1)")
      .replace(/∞/g, "inf")
      .replace(/\+inf/g, "inf")
      .replace(/infty/g, "inf")
      .replace(/\{|\}/g, "")
      .replace(/^\+/, "");
  }

  // Safely evaluate a simple numeric expression (no arbitrary JS)
  function tryEvalNumeric(norm) {
    if (!norm) return null;
    // Allow digits, ops, parens, dot, pi, e, sqrt, ln, exp
    let expr = norm
      .replace(/(\d)(pi|e|sqrt|ln|exp|\()/g, "$1*$2")
      .replace(/(\))(pi|e|sqrt|ln|exp|\d|\()/g, "$1*$2")
      .replace(/\^/g, "**")
      .replace(/\bpi\b/g, "(Math.PI)")
      .replace(/\be\b/g, "(Math.E)")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\bln\(/g, "Math.log(")
      .replace(/\bexp\(/g, "Math.exp(");

    // Whitelist check
    const stripped = expr.replace(/Math\.(PI|E|sqrt|log|exp)/g, "");
    if (!/^[0-9+\-*/().\s]+$/.test(stripped)) {
      return null;
    }
    try {
      const val = Function('"use strict"; return (' + expr + ");")();
      if (typeof val === "number" && Number.isFinite(val)) {
        return val;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  // Strip explicit multiplication signs for algebraic comparison (2*x -> 2x)
  function stripMul(s) {
    return s.replace(/(\d)\*([a-z(])/g, "$1$2").replace(/([a-z)])\*([a-z(])/g, "$1$2");
  }

  // Check if user answer matches any accepted answer
  function checkAnswer(userRaw, acceptedList) {
    const userNorm = normalizeStr(userRaw);
    if (!userNorm) return false;
    const userNoMul = stripMul(userNorm);
    const userNum = tryEvalNumeric(userNorm);

    const list = Array.isArray(acceptedList) ? acceptedList : [acceptedList];
    for (const acc of list) {
      const accNorm = normalizeStr(acc);
      if (userNorm === accNorm || userNoMul === stripMul(accNorm)) {
        return true;
      }
      // Handle unordered pairs/sets separated by ; (e.g. "2;5" == "5;2")
      if (accNorm.includes(";") && userNorm.includes(";")) {
        const aParts = accNorm.split(";").sort();
        const uParts = userNorm.split(";").sort();
        if (aParts.length === uParts.length && aParts.every((p, i) => p === uParts[i])) {
          return true;
        }
      }
      // Numeric tolerance check
      const accNum = tryEvalNumeric(accNorm);
      if (userNum !== null && accNum !== null) {
        if (Math.abs(userNum - accNum) <= 1e-3 * Math.max(1, Math.abs(accNum))) {
          return true;
        }
      }
    }
    return false;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Convert a string containing LaTeX into clean plain Unicode text (for <option> and title attributes)
  function toPlainText(text) {
    if (!text) return "";
    return String(text)
      .replace(/\$\$/g, "")
      .replace(/\$/g, "")
      .replace(/\\mathbb\{R\}/g, "ℝ")
      .replace(/\\mathbb\{C\}/g, "ℂ")
      .replace(/\\mathbb\{K\}/g, "𝕂")
      .replace(/\\mathbb\{N\}/g, "ℕ")
      .replace(/\\mathbb\{Z\}/g, "ℤ")
      .replace(/\\mathbb\{Q\}/g, "ℚ")
      .replace(/\\mathbb\{([^}]+)\}/g, "$1")
      .replace(/\\mathcal\{([^}]+)\}/g, "$1")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\times/g, "×")
      .replace(/\\cdot/g, "·")
      .replace(/\\le\b/g, "≤")
      .replace(/\\ge\b/g, "≥")
      .replace(/\\neq\b/g, "≠")
      .replace(/\\to\b/g, "→")
      .replace(/\\infty/g, "∞")
      .replace(/\\pi\b/g, "π")
      .replace(/\\Delta\b/g, "Δ")
      .replace(/\\theta\b/g, "θ")
      .replace(/\\lambda\b/g, "λ")
      .replace(/\\alpha\b/g, "α")
      .replace(/\\beta\b/g, "β")
      .replace(/\\sigma\b/g, "σ")
      .replace(/\\varepsilon\b/g, "ε")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)")
      .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
      .replace(/\\([a-zA-Z]+)/g, "$1")
      .replace(/[{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Render mixed text containing $$...$$ (display), \[...\], $...$ (inline), and \(...\) using KaTeX
  function renderMathHTML(text) {
    if (!text) return "";
    const hasKatex = typeof window.katex !== "undefined";

    function renderLatex(tex, displayMode) {
      if (!hasKatex) {
        return displayMode
          ? `<div class="katex-fallback-block">${escapeHtml(tex)}</div>`
          : `<code class="katex-fallback-inline">${escapeHtml(tex)}</code>`;
      }
      try {
        return window.katex.renderToString(tex, {
          displayMode: displayMode,
          throwOnError: true,
          strict: false
        });
      } catch (err) {
        if (window.console && console.warn) {
          console.warn("[KaTeX render error]", err && err.message, "in:", tex);
        }
        try {
          return window.katex.renderToString(tex, {
            displayMode: displayMode,
            throwOnError: false,
            strict: false
          });
        } catch (_) {
          return escapeHtml(tex);
        }
      }
    }

    // 1. Extract display $$...$$ / \[...\] and inline $...$ / \(...\) into placeholders so **bold** / *italic* can span math cleanly
    const placeholders = [];
    let tokenized = String(text)
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => {
        const idx = placeholders.length;
        placeholders.push(`<div class="math-display">${renderLatex(inner.trim(), true)}</div>`);
        return `@@MATH${idx}@@`;
      })
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => {
        const idx = placeholders.length;
        placeholders.push(`<div class="math-display">${renderLatex(inner.trim(), true)}</div>`);
        return `@@MATH${idx}@@`;
      });

    tokenized = tokenized
      .replace(/\$([^$\n]+?)\$/g, (_, inner) => {
        const idx = placeholders.length;
        placeholders.push(renderLatex(inner.trim(), false));
        return `@@MATH${idx}@@`;
      })
      .replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => {
        const idx = placeholders.length;
        placeholders.push(renderLatex(inner.trim(), false));
        return `@@MATH${idx}@@`;
      });

    // 2. Escape remaining text, then apply **bold**, *italic*, and newlines
    let html = escapeHtml(tokenized)
      .replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^\*])\*([^\*\n]+?)\*(?!\*)/g, "$1<em>$2</em>")
      .replace(/\n/g, "<br>");

    // 3. Restore rendered KaTeX HTML
    return html.replace(/@@MATH(\d+)@@/g, (_, idx) => placeholders[Number(idx)] || "");
  }

  // Diagnostic audit: validates every LaTeX string across CurriculumAPI, RevisionAPI, and DemonstrationsAPI
  function runLatexAudit() {
    const errors = [];
    let checkedStrings = 0;
    let checkedFormulas = 0;

    function auditString(str, loc) {
      if (typeof str !== "string" || !str) return;
      checkedStrings++;
      let remaining = str;

      const checkTex = (tex, displayMode) => {
        checkedFormulas++;
        if (typeof window.katex === "undefined") {
          errors.push({ loc, kind: "NO_KATEX", detail: tex });
          return;
        }
        try {
          window.katex.renderToString(tex.trim(), { displayMode, throwOnError: true, strict: false });
        } catch (err) {
          errors.push({ loc, kind: "KATEX_PARSE", detail: `${err.message} :: ${tex}` });
        }
      };

      remaining = remaining.replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => {
        checkTex(inner, true);
        return "";
      });
      remaining = remaining.replace(/\$([^$\n]+?)\$/g, (_, inner) => {
        checkTex(inner, false);
        return "";
      });

      // Any leftover $ or \command outside math?
      if (/\$/.test(remaining)) {
        errors.push({ loc, kind: "STRAY_DOLLAR", detail: remaining.slice(0, 140) });
      }
      if (/\\[a-zA-Z]{2,}/.test(remaining)) {
        errors.push({ loc, kind: "RAW_MACRO", detail: remaining.slice(0, 140) });
      }
    }

    function auditBi(val, loc) {
      if (!val) return;
      if (typeof val === "string") {
        auditString(val, loc);
      } else if (typeof val === "object") {
        if (val.fr) auditString(val.fr, `${loc}.fr`);
        if (val.en) auditString(val.en, `${loc}.en`);
      }
    }

    if (window.CurriculumAPI) {
      for (const ch of window.CurriculumAPI.getAllChapters()) {
        auditBi(ch.title, `${ch.id}.title`);
        auditBi(ch.subtitle, `${ch.id}.subtitle`);
        (ch.sections || []).forEach((s, si) => {
          auditBi(s.title, `${ch.id}.s${si}.title`);
          auditBi(s.content, `${ch.id}.s${si}.content`);
          auditBi(s.tip, `${ch.id}.s${si}.tip`);
          auditString(s.formula, `${ch.id}.s${si}.formula`);
          if (s.example) {
            if (s.example.steps) {
              auditBi(s.example.problem, `${ch.id}.s${si}.ex.problem`);
              s.example.steps.forEach((st, k) => {
                auditBi(st.title, `${ch.id}.s${si}.ex.st${k}.title`);
                auditBi(st.detail, `${ch.id}.s${si}.ex.st${k}.detail`);
              });
              auditBi(s.example.conclusion, `${ch.id}.s${si}.ex.conclusion`);
            } else {
              auditBi(s.example, `${ch.id}.s${si}.ex`);
            }
          }
          (s.exercises || []).forEach((ex, ei) => {
            auditBi(ex.question, `${ch.id}.s${si}.q${ei}`);
            auditBi(ex.hint, `${ch.id}.s${si}.q${ei}.hint`);
            auditBi(ex.solution, `${ch.id}.s${si}.q${ei}.sol`);
          });
        });
        (ch.conclusionTest || []).forEach((ex, ei) => {
          auditBi(ex.question, `${ch.id}.test.q${ei}`);
          auditBi(ex.hint, `${ch.id}.test.q${ei}.hint`);
          auditBi(ex.solution, `${ch.id}.test.q${ei}.sol`);
        });

        if (window.RevisionAPI) {
          const rev = window.RevisionAPI.getChapterRevision(ch.id);
          if (rev) {
            (rev.flashcards || []).forEach((fc, i) => {
              auditBi(fc.q, `${ch.id}.fc${i}.q`);
              auditBi(fc.a, `${ch.id}.fc${i}.a`);
            });
            (rev.mcqs || []).forEach((m, i) => {
              auditBi(m.q, `${ch.id}.mcq${i}.q`);
              (m.options || []).forEach((o, oi) => auditBi(o, `${ch.id}.mcq${i}.o${oi}`));
              auditBi(m.exp, `${ch.id}.mcq${i}.exp`);
            });
            if (rev.mindmap) {
              auditBi(rev.mindmap.center, `${ch.id}.mm.center`);
              (rev.mindmap.branches || []).forEach((br, bi) => {
                auditBi(br.title, `${ch.id}.mm.b${bi}.title`);
                (br.nodes || []).forEach((n, ni) => auditBi(n, `${ch.id}.mm.b${bi}.n${ni}`));
              });
            }
          }
          const fiche = window.RevisionAPI.getChapterFiche(ch.id);
          if (fiche) {
            auditBi(fiche.title, `${ch.id}.fiche.title`);
            (fiche.formulas || []).forEach((f, i) => auditString(f, `${ch.id}.fiche.f${i}`));
            (fiche.tips || []).forEach((tp, i) => auditBi(tp, `${ch.id}.fiche.t${i}`));
          }
          const redac = window.RevisionAPI.getChapterRedaction(ch.id);
          if (redac) {
            auditBi(redac.title, `${ch.id}.redac.title`);
            auditBi(redac.statement, `${ch.id}.redac.stmt`);
            (redac.lines || []).forEach((ln, i) => {
              auditBi(ln.text, `${ch.id}.redac.l${i}.text`);
              auditBi(ln.note, `${ch.id}.redac.l${i}.note`);
            });
          }
        }

        if (window.DemonstrationsAPI && window.DemonstrationsAPI.hasDemonstrations(ch.id)) {
          const demos = window.DemonstrationsAPI.getChapterDemonstrations(ch.id);
          demos.forEach((d, di) => {
            auditBi(d.title, `${ch.id}.demo${di}.title`);
            auditBi(d.statement, `${ch.id}.demo${di}.stmt`);
            auditBi(d.keyIdea, `${ch.id}.demo${di}.idea`);
            (d.steps || []).forEach((st, si) => {
              auditBi(st.title, `${ch.id}.demo${di}.s${si}.title`);
              auditBi(st.detail, `${ch.id}.demo${di}.s${si}.detail`);
            });
            auditBi(d.qed, `${ch.id}.demo${di}.qed`);
          });
        }
      }
    }

    return { checkedStrings, checkedFormulas, errors };
  }

  return {
    checkAnswer,
    renderMathHTML,
    toPlainText,
    runLatexAudit
  };
})();
