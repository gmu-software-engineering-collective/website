import { useRef, useState } from "react";
import { WORKSHOPS, WORKSHOP_TOPICS } from "./content";

const UPCOMING_COUNT = 4;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "calendar", label: "Calendar" },
];

const toDate = (value) => (value ? new Date(value) : null);
const formatTime = (date) => date.toLocaleString("en-US", { hour: "numeric", minute: "2-digit" });
const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

// Workshops from today on, plus any whose date is still TBA
function upcomingWorkshops() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return WORKSHOPS.map((workshop) => ({ ...workshop, date: toDate(workshop.date) }))
    .filter((workshop) => !workshop.date || workshop.date >= startOfToday)
    .slice(0, UPCOMING_COUNT);
}

function DateBlock({ date }) {
  return (
    <span className={`date-block${date ? "" : " date-block--tba"}`}>
      <small>{date ? date.toLocaleString("en-US", { month: "short" }) : "Date"}</small>
      {date ? date.getDate() : "TBA"}
    </span>
  );
}

function WorkshopCard({ workshop }) {
  const { date } = workshop;
  return (
    <article className={`workshop-card${date ? "" : " workshop-card--tba"}`}>
      <div className="workshop-card__top">
        <DateBlock date={date} />
        <div className="workshop-card__heading">
          <h3>{workshop.title}</h3>
          {workshop.tag && <span className="workshop-card__tag">{workshop.tag}</span>}
        </div>
      </div>
      <p>{workshop.detail}</p>
      <p className="workshop-card__meta">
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

// A month grid with a dot on each workshop day
function WorkshopCalendar({ workshops }) {
  const dated = workshops.filter((workshop) => workshop.date);
  const firstDate = dated[0]?.date ?? new Date();
  const [month, setMonth] = useState(new Date(firstDate.getFullYear(), firstDate.getMonth(), 1));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingDays = new Date(year, monthIndex, 1).getDay();
  const daysInPreviousMonth = new Date(year, monthIndex, 0).getDate();
  const today = new Date();

  const cells = [];
  for (let i = leadingDays - 1; i >= 0; i--) cells.push({ day: daysInPreviousMonth - i, outside: true });
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, monthIndex, day);
    cells.push({ day, date, workshop: dated.find((workshop) => isSameDay(workshop.date, date)) });
  }
  for (let day = 1; cells.length % 7; day++) cells.push({ day, outside: true });

  const hasWorkshopThisMonth = cells.some((cell) => cell.workshop);
  const emptyMessage = dated.length === 0
    ? "No workshops scheduled yet. They're planned before each semester and announced on Discord."
    : !hasWorkshopThisMonth && "No workshops this month.";
  const changeMonth = (step) => setMonth(new Date(year, monthIndex + step, 1));

  return (
    <div className="workshop-calendar">
      <div className="workshop-calendar__head">
        <h3>{month.toLocaleString("en-US", { month: "long", year: "numeric" })}</h3>
        <div className="workshop-calendar__nav">
          <button type="button" onClick={() => changeMonth(-1)} aria-label="Previous month">‹</button>
          <button type="button" onClick={() => changeMonth(1)} aria-label="Next month">›</button>
        </div>
      </div>
      <div className="workshop-calendar__grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="workshop-calendar__weekday">{weekday}</span>
        ))}
        {cells.map((cell, index) => (
          <span
            key={index}
            className={[
              "workshop-calendar__day",
              cell.outside && "is-outside",
              cell.date && isSameDay(cell.date, today) && "is-today",
              cell.workshop && "has-workshop",
            ].filter(Boolean).join(" ")}
            title={cell.workshop ? `${cell.workshop.title} · ${formatTime(cell.workshop.date)}` : undefined}
          >
            {cell.day}
            {cell.workshop && <span className="visually-hidden">: {cell.workshop.title}</span>}
          </span>
        ))}
        {emptyMessage && (
          <div className="workshop-calendar__empty"><p>{emptyMessage}</p></div>
        )}
      </div>
    </div>
  );
}

function WorkshopsSection() {
  const [activeTab, setActiveTab] = useState("upcoming");
  const tabRefs = useRef({});
  const workshops = upcomingWorkshops();

  // Left/right arrows move between tabs
  const handleTabKey = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const index = TABS.findIndex((tab) => tab.id === activeTab);
    const next = TABS[(index + step + TABS.length) % TABS.length].id;
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section" id="workshops">
      <div className="container">
        <h2 className="section__title">Workshops</h2>
        <p className="section__lead">Short, hands-on sessions, timed to what we&apos;re building.</p>

        <div className="workshops">
          <div>
            <div className="workshops__tabs" role="tablist" aria-label="Workshops">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  ref={(element) => { tabRefs.current[tab.id] = element; }}
                  type="button"
                  role="tab"
                  id={`workshops-tab-${tab.id}`}
                  aria-controls={`workshops-panel-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={handleTabKey}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="workshops__panel"
              role="tabpanel"
              id={`workshops-panel-${activeTab}`}
              aria-labelledby={`workshops-tab-${activeTab}`}
            >
              {activeTab === "upcoming" ? (
                <div className="workshop-cards">
                  {workshops.map((workshop) => (
                    <WorkshopCard key={workshop.title} workshop={workshop} />
                  ))}
                </div>
              ) : (
                <WorkshopCalendar workshops={workshops} />
              )}
            </div>
          </div>

          <div className="workshop-topics">
            <p>Workshops can cover an array of fundamental domains, like:</p>
            <ul>
              {WORKSHOP_TOPICS.map((topic) => (
                <li key={topic.name} title={topic.detail}>
                  <span className="workshop-topics__tag">{topic.tag}</span>
                  {topic.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorkshopsSection;
