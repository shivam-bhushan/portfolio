import React from 'react';
import { Button } from '../components/Button.jsx';
import { SectionLabel } from '../components/SectionLabel.jsx';
import { Tag } from '../components/Tag.jsx';

const EXP = [
  {
    role: 'Software Engineer 2', org: 'Walmart Global Tech, Bangalore', span: 'Jan 2025 — Present',
    pts: [
      'Scaled DannY, a Google ADK-based AI agent service, from a few hundred to 10,000 users by finding event-loop blocking as the main bottleneck and converting synchronous calls to non-blocking async I/O, cutting per-request wait time for CPU from 600–800ms to ~5ms.',
      "Engineered core components of DannY, Walmart's internal data analytics agent: a self-serve reporting and alerting service (Node.js, Python; 3-engineer team) that turns analysts' ad-hoc KPI queries into scheduled reports and threshold alerts; its engine sends 50K–60K emails daily with zero duplicate or lost deliveries, validated under 20% fault injection.",
      "Owned DannY's agent skills framework, which lets users add custom capabilities to the agent, end-to-end (TypeScript, PostgreSQL) across the agent, backend, and APIs; upgraded skills from single prompt files to packages that bundle reference files and executable scripts, with sandboxed execution and input validation.",
      'Drove adoption to 18x month-over-month growth in custom-skill usage; set review guidelines that blocked 200+ non-compliant skills, launched skill sharing across teams, and led UI delivery through task ownership and QA.',
      'Diagnosed compatibility issues blocking multi-factor authentication (MFA) rollout across 5,000+ Airflow data pipelines in 7 international markets, enabling enforcement without breaking older or newer pipeline versions ahead of a 14-day compliance deadline.',
      'Automated migration of thousands of Airflow data pipelines to a newer platform version using Python and GCP APIs, cutting migration time from ~40 to ~15 minutes per pipeline.',
      "Shipped the reporting service's monitoring service, which uses ML-based anomaly detection to flag unusual behavior across multiple data sources; owned its testing, Kubernetes/Docker deployments, and production debugging.",
    ],
  },
  {
    role: 'Research and Development Intern', org: 'IIT Madras, Chennai', span: 'Jan 2024 — Jul 2024',
    pts: [
      'Developed an Electron/React desktop GUI for a Vessel Management System, plus REST APIs and a React Native app for real-time sailor-to-officer data transmission.',
    ],
  },
];
const PROJECTS = [
  {
    name: 'Kado', org: 'kado.studio', span: '2025',
    pts: [
      'Solo-building an AI-native platform that helps marketing agencies plan, create, and launch ad campaigns faster. (TypeScript, React, Node.js, Prisma, GCP Cloud Run, Claude API)',
      'Designed the orchestration engine: a durable workflow executor chaining 14+ steps (brand scraping, AI copy/image generation, human approval gates, Meta Ads publishing, performance sync), with clean architecture isolating business logic from Prisma, Meta, and AI providers.',
    ],
  },
];
const SKILLS = ['Python', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'React.js', 'Next.js', 'Tailwind CSS', 'HTML5/CSS3', 'FastAPI', 'Node.js', 'Express.js', 'RESTful API Design', 'Microservices', 'LangChain', 'Google ADK', 'RAG Architectures', 'Prompt Engineering', 'Agentic Workflows', 'PostgreSQL', 'MySQL', 'Kafka', 'Redis', 'GCP (Dataproc, GCS)', 'Docker', 'Kubernetes', 'CI/CD', 'Git'];

export function Resume() {
  return (
    <div style={{ paddingTop: 120 }} data-screen-label="Resume">
      <div className="resume-grid" style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'var(--space-8) var(--container-pad) var(--space-10)' }}>
        <div className="resume-sidebar" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'var(--text-3xl)', letterSpacing: 'var(--tracking-display)', color: 'var(--fg-0)', margin: 0 }}>Resume</h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 'var(--leading-body)', color: 'var(--fg-1)', margin: 0 }}>
            Full-Stack Software Engineer building scalable backend microservices, responsive React frontends, and Generative AI applications — LLM-powered tools with LangChain, Google ADK, and RAG pipelines, shipped on Kubernetes.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button size="sm" href="/resume.pdf">Download PDF</Button>
            <Button variant="secondary" size="sm" href="mailto:shivam13202@gmail.com">Email me</Button>
          </div>
          <div>
            <SectionLabel rule={false} style={{ marginBottom: 12 }}>Skills</SectionLabel>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{SKILLS.map((s) => <Tag key={s}>{s}</Tag>)}</div>
          </div>
          <div>
            <SectionLabel rule={false} style={{ marginBottom: 12 }}>Certifications & Awards</SectionLabel>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, lineHeight: 1.6, color: 'var(--fg-1)', margin: '0 0 12px' }}>
              Applied AI for Real-World Applications (Certificate of Merit, 95%) — IIT Kharagpur, Jul – Oct 2026.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, lineHeight: 1.6, color: 'var(--fg-1)', margin: 0 }}>
              Walmart Bravo Award — recognized as an early GenAI adopter for building automation tools from the ground up that boosted developer productivity and AI adoption across the data organization.
            </p>
          </div>
        </div>
        <div>
          <SectionLabel style={{ marginBottom: 32 }}>Experience</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {EXP.map((e) => (
              <div key={e.role} className="resume-row">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-2)', paddingTop: 3 }}>{e.span}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-lg)', letterSpacing: 'var(--tracking-display)', color: 'var(--fg-0)' }}>{e.role}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-2)', margin: '4px 0 12px' }}>{e.org}</div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {e.pts.map((p) => <li key={p} style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.6, color: 'var(--fg-1)' }}>{p}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <SectionLabel style={{ margin: '56px 0 24px' }}>Projects</SectionLabel>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
            {PROJECTS.map((p) => (
              <div key={p.name} className="resume-row">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-2)', paddingTop: 3 }}>{p.span}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-lg)', letterSpacing: 'var(--tracking-display)', color: 'var(--fg-0)' }}>{p.name}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-2)', margin: '4px 0 12px' }}>{p.org}</div>
                  <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {p.pts.map((pt) => <li key={pt} style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.6, color: 'var(--fg-1)' }}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <SectionLabel style={{ margin: '56px 0 24px' }}>Education</SectionLabel>
          <div className="resume-row">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-2)', paddingTop: 3 }}>Sept 2020 — Jun 2024</div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 'var(--text-lg)', letterSpacing: 'var(--tracking-display)', color: 'var(--fg-0)' }}>B.Tech, Computer Science and Engineering</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--fg-2)', marginTop: 4 }}>SRM Institute of Science and Technology</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
