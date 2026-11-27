import { WORKSHOPS } from "./content";

const UPCOMING_COUNT = 3;

const formatTime = (date) => date.toLocaleString("en-US", { hour: "numeric", minute: "2-digit" });

// Workshops from today on, plus any whose date is still TBA
function upcomingWorkshops() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return WORKSHOPS.map((workshop) => ({ ...workshop, date: workshop.date ? new Date(workshop.date) : null }))
    .filter((workshop) => !workshop.date || workshop.date >= startOfToday)
    .slice(0, UPCOMING_COUNT);
}

function DateBlock({ date }) {
  return (
    <span className="date-block">
      <small>{date ? date.toLocaleString("en-US", { month: "short" }) : "Date"}</small>
      {date ? date.getDate() : "TBA"}
    </span>
  );
}

// The next workshop, shown large with its tag, time and place
function NextWorkshop({ workshop }) {
  const { date } = workshop;
  return (
    <article className="workshop workshop--next">
      <div className="workshop__top">
        <DateBlock date={date} />
        <div className="workshop__heading">
          <h4>{workshop.title}</h4>
          {workshop.tag && <span className="workshop__tag">{workshop.tag}</span>}
        </div>
      </div>
      <p>{workshop.detail}</p>
      <p className="workshop__meta">
        {date ? (
          <>
            <span>{date.toLocaleString("en-US", { weekday: "long" })}</span>
            <span>{formatTime(date)}</span>
          </>
        ) : (
          <span>Time TBA</span>
        )}
        <span>{workshop.place}</span>
      </p>
    </article>
  );
}

// The ones after it, in a compact list
function LaterWorkshop({ workshop }) {
  return (
    <article className="workshop workshop--later">
      <DateBlock date={workshop.date} />
      <div className="workshop__heading">
        <h4>{workshop.title}</h4>
        <p>{workshop.detail}</p>
      </div>
    </article>
  );
}

function WorkshopsSection() {
  const [next, ...later] = upcomingWorkshops();

  return (
    <section className="section" id="workshops">
      <div className="container">
        <h2 className="section__title">Upcoming Workshops</h2>
        <p className="section__lead">Short, hands-on sessions, timed to what we&apos;re building.</p>

        <div className="workshops">
          <h3 className="workshops__heading">Upcoming</h3>
          {next ? (
            <div className={`workshops__layout${later.length ? "" : " workshops__layout--single"}`}>
              <NextWorkshop workshop={next} />
              {later.length > 0 && (
                <div className="workshops__later">
                  {later.map((workshop) => (
                    <LaterWorkshop key={workshop.title} workshop={workshop} />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="workshops__empty">
              No workshops scheduled yet. They&apos;re planned before each semester and announced on Discord.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default WorkshopsSection;
