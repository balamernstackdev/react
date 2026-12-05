import {
  Sparkles,
  Lightbulb,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  Copy,
  Check
} from "lucide-react";
import { useState } from "react";

export default function DocsPanel({
  step,
  stepIndex,
  totalSteps,
  isCompleted,
  onToggleComplete,
  onPrev,
  onNext,
  showDataset,
  sampleCourses,
  onBackToStep
}) {
  const [copiedJson, setCopiedJson] = useState(false);

  if (showDataset) {
    const jsonText = JSON.stringify(sampleCourses, null, 2);
    const handleCopyJson = () => {
      navigator.clipboard.writeText(jsonText);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    };

    return (
      <section className="docs-panel" aria-label="Sample Dataset Documentation">
        <div className="docs-header-row">
          <span className="step-pill">
            <Database size={14} /> Dataset Reference
          </span>
          <button type="button" className="btn-secondary" onClick={onBackToStep}>
            Back to Step {step.id}
          </button>
        </div>

        <h2 className="docs-title">Included Sample Data: courses.json</h2>
        <p className="docs-summary">
          This structured JSON dataset powers Steps 6 and 7. Students can inspect every field
          (`id`, `title`, `category`, `level`, `duration`, `students`, `description`) and see
          how the exact same data transforms into responsive UI cards.
        </p>

        <div className="code-card">
          <div className="code-card-bar">
            <span>public/data/courses.json ({sampleCourses.length} records)</span>
            <button type="button" className="copy-mini-btn" onClick={handleCopyJson}>
              {copiedJson ? <Check size={14} /> : <Copy size={14} />}
              <span>{copiedJson ? "Copied" : "Copy JSON"}</span>
            </button>
          </div>
          <pre className="json-pre">
            <code>{jsonText}</code>
          </pre>
        </div>
      </section>
    );
  }

  return (
    <section className="docs-panel" aria-label={`Documentation for ${step.title}`}>
      <div className="docs-header-row">
        <span className="step-pill">
          Step {step.id} of {totalSteps} • {step.duration}
        </span>
        <button
          type="button"
          className={`complete-pill ${isCompleted ? "done" : ""}`}
          onClick={() => onToggleComplete(step.id)}
        >
          <CheckCircle2 size={15} />
          <span>{isCompleted ? "Completed" : "Mark Complete"}</span>
        </button>
      </div>

      <h2 className="docs-title">{step.title}</h2>
      <p className="docs-summary">{step.summary}</p>

      <div className="callout callout-diff">
        <div className="callout-title">
          <Sparkles size={16} />
          <span>What Changed in This Step</span>
        </div>
        <p>{step.whatChanged}</p>
      </div>

      <div className="docs-section">
        <h3>Key Concepts Covered</h3>
        <ul className="concept-list">
          {step.concepts.map((concept) => (
            <li key={concept}>{concept}</li>
          ))}
        </ul>
      </div>

      <div className="docs-section">
        <h3>How It Works</h3>
        <div className="explanation-list">
          {step.explanation.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="callout callout-challenge">
        <div className="callout-title">
          <Lightbulb size={16} />
          <span>Try It in the Live Editor</span>
        </div>
        <p>{step.challenge}</p>
      </div>

      <div className="docs-nav">
        <button
          type="button"
          className="btn-secondary"
          onClick={onPrev}
          disabled={stepIndex === 0}
        >
          <ArrowLeft size={16} />
          <span>Previous</span>
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={onNext}
          disabled={stepIndex === totalSteps - 1}
        >
          <span>Next Step</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
