import { useRef } from "react";
import systemDesign from "../../assets/how-we-work/system-design.png";
import { REVIEW_EXAMPLE, WORKFLOW_STEPS } from "./content";

const ACTIVE_STEP = "Design";
const DIAGRAM_ALT =
  "System design for a file upload and retrieval service: clients upload through API Gateway and Lambda into S3, metadata goes to DynamoDB, and downloads are served through a CDN.";

// Pull request header: title, number, status and branches
function ReviewHeader() {
  return (
    <div className="review__header">
      <strong className="review__title">
        {REVIEW_EXAMPLE.title} <span>#{REVIEW_EXAMPLE.number}</span>
      </strong>
      <span className="review__badge">Open</span>
      <small className="review__branch">
        wants to merge <code>{REVIEW_EXAMPLE.branch}</code> into <code>main</code>
      </small>
    </div>
  );
}

// The diagram opens full size in a dialog when clicked
function ReviewDiagram() {
  const lightbox = useRef(null);

  return (
    <figure className="review__canvas">
      <figcaption className="review__tab">system-design.png</figcaption>
      <button
        className="review__diagram"
        type="button"
        aria-label="Enlarge the system design diagram"
        onClick={() => lightbox.current?.showModal()}
      >
        <span className="review__diagram-inner">
          <img src={systemDesign} alt={DIAGRAM_ALT} width="3744" height="2719" />
          {REVIEW_EXAMPLE.feedback.map((item, index) => (
            <span
              key={item.topic}
              className="review__pin"
              style={{ left: item.pin.x, top: item.pin.y }}
              aria-hidden="true"
            >
              {index + 1}
            </span>
          ))}
        </span>
      </button>
      <p className="review__hint">Click the diagram to enlarge</p>

      <dialog ref={lightbox} className="review-lightbox" onClick={() => lightbox.current?.close()}>
        <img src={systemDesign} alt={DIAGRAM_ALT} />
        <p>Click anywhere or press Esc to close</p>
      </dialog>
    </figure>
  );
}

// Review comments as sticky notes, numbered to match the pins on the diagram
function ReviewFeedback() {
  return (
    <div className="review__feedback">
      <h3>Review feedback</h3>
      <p>{REVIEW_EXAMPLE.feedbackIntro}</p>
      <ol className="review__notes">
        {REVIEW_EXAMPLE.feedback.map((item) => (
          <li key={item.topic}>
            <strong>{item.topic}:</strong> {item.question}
          </li>
        ))}
      </ol>
    </div>
  );
}

function HowWeWorkSection() {
  return (
    <section className="section" id="how-we-work">
      <div className="container">
        <h2 className="section__title">Build Real Software, Then Get It Reviewed</h2>
        <div className="review-intro">
          <ol className="flow" aria-label="Every change goes through">
            {WORKFLOW_STEPS.map((step) => (
              <li key={step}>
                <span className="flow__step">{step}</span>
              </li>
            ))}
          </ol>
          <p>You don&apos;t watch the process, you run it.</p>
        </div>

        <div className="review">
          <ReviewHeader />

          <div className="review__body">
            <ol className="review__steps" aria-label="Workflow steps">
              {WORKFLOW_STEPS.map((step) => (
                <li
                  key={step}
                  className={step === ACTIVE_STEP ? "is-active" : undefined}
                  aria-current={step === ACTIVE_STEP ? "step" : undefined}
                >
                  {step}
                </li>
              ))}
            </ol>

            <ReviewDiagram />

            <aside className="review__explain">
              <h3>Explanation</h3>
              <p>{REVIEW_EXAMPLE.explanation}</p>
              <h3>Key decision</h3>
              <p>{REVIEW_EXAMPLE.decision}</p>
            </aside>

            <ReviewFeedback />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowWeWorkSection;
