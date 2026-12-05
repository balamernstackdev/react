import { CheckCircle2, Circle, Database, BookOpen, X } from "lucide-react";

export default function Sidebar({
  steps,
  currentStepIndex,
  completedSteps,
  onSelectStep,
  onToggleComplete,
  showDatasetModal,
  onOpenDataset,
  isOpen,
  onClose
}) {
  const progress = Math.round((completedSteps.length / steps.length) * 100);

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Tutorial Steps">
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <BookOpen size={18} />
            <span>Curriculum</span>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="progress-box">
          <div className="progress-label">
            <span>Progress</span>
            <span>
              {completedSteps.length}/{steps.length} ({progress}%)
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <nav className="step-list">
          {steps.map((step, index) => {
            const isActive = index === currentStepIndex && !showDatasetModal;
            const isDone = completedSteps.includes(step.id);
            return (
              <div key={step.id} className={`step-item ${isActive ? "active" : ""}`}>
                <button
                  type="button"
                  className="step-select-btn"
                  onClick={() => {
                    onSelectStep(index);
                    onClose();
                  }}
                >
                  <span className="step-num">Step {step.id}</span>
                  <span className="step-name">{step.shortTitle}</span>
                  <span className="step-duration">{step.duration}</span>
                </button>
                <button
                  type="button"
                  className={`check-btn ${isDone ? "done" : ""}`}
                  onClick={() => onToggleComplete(step.id)}
                  title={isDone ? "Mark incomplete" : "Mark complete"}
                  aria-label={isDone ? `Mark step ${step.id} incomplete` : `Mark step ${step.id} complete`}
                >
                  {isDone ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                </button>
              </div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className={`dataset-btn ${showDatasetModal ? "active" : ""}`}
            onClick={() => {
              onOpenDataset();
              onClose();
            }}
          >
            <Database size={16} />
            <span>Included Sample Data (JSON)</span>
          </button>
        </div>
      </aside>
    </>
  );
}
