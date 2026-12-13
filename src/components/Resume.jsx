import useReveal from '../hooks/useReveal.js';
import { resume } from '../data/content.js';

export default function Resume() {
  const ref = useReveal();

  return (
    <section id="resume" className="section container reveal" ref={ref}>
      <div className="section-head">
        <span className="section-num">05 — résumé</span>
        <h2 className="section-title">
          The whole story, <em>on one page.</em>
        </h2>
      </div>

      <div className="resume-grid">
        <div className="resume-main">
          <p className="resume-summary">{resume.summary}</p>

          <div className="resume-block">
            <h3 className="resume-label">Education</h3>
            <ul className="resume-edu">
              {resume.education.map(item => (
                <li key={item.degree}>
                  <span className="resume-edu-main">
                    <span className="resume-edu-degree">{item.degree}</span>
                    <span className="resume-edu-school">{item.school}</span>
                  </span>
                  <span className="resume-edu-meta">
                    <span className="resume-edu-score">{item.score}</span>
                    <span>{item.period}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="resume-split">
            <div className="resume-block">
              <h3 className="resume-label">Languages</h3>
              <ul className="resume-tags">
                {resume.languages.map(language => (
                  <li key={language}>{language}</li>
                ))}
              </ul>
            </div>

            <div className="resume-block">
              <h3 className="resume-label">Strengths</h3>
              <ul className="resume-tags">
                {resume.strengths.map(strength => (
                  <li key={strength}>{strength}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="resume-card" aria-label="Download résumé">
          <div className="resume-paper" aria-hidden="true">
            <span className="resume-paper-name">Anu Karki</span>
            <span className="resume-paper-role">{resume.role}</span>
            <span className="resume-paper-rule" />
            <span className="resume-paper-line is-wide" />
            <span className="resume-paper-line" />
            <span className="resume-paper-line is-short" />
            <span className="resume-paper-line is-wide" />
            <span className="resume-paper-line" />
            <span className="resume-paper-badge">PDF</span>
          </div>

          <div className="resume-card-body">
            <h3 className="resume-card-title">{resume.fileName}</h3>
            <p className="resume-card-meta">
              One page · PDF · updated {resume.updated}
            </p>

            <ul className="resume-includes">
              {resume.includes.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="resume-actions">
              <a
                href={resume.file}
                download={resume.fileName}
                className="btn btn-primary"
              >
                Download CV <span className="arrow" aria-hidden="true">↓</span>
              </a>
              <a
                href={resume.file}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                Open in browser <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
