import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
  usePageTitle('About');
  return (
    <section className="section">
      <div className="container prose">
        <h1 className="page-title">About WorshipStage</h1>
        <p>
          Worship musicians give their time every week. Good tools should not be one more thing to pay for or
          figure out before Sunday.
        </p>
        <p>
          WorshipStage exists to make practical worship tools accessible to musicians and churches of any size.
          We start with free core tools that solve real problems on the platform and in rehearsal, and grow from
          there based on what teams actually need.
        </p>
        <p>
          Each tool works on its own, and over time they will connect through a shared setlist so your team can
          prepare less and play with confidence.
        </p>
      </div>
    </section>
  );
}
