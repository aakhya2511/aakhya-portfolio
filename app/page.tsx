import VideoIntro from "@/components/hero/VideoIntro";
import styles from "./page.module.css";

const EXPERIENCE = [
  {
    role: "Data Engineer Intern",
    org: "Tenet Health",
    time: "Jun 2025 – May 2026",
    location: "Dallas, TX",
    points: [
      "Built and maintained ETL/ELT pipelines with Python, SQL, and PySpark for healthcare data platforms.",
      "Migrated 50+ enterprise analytics workloads from IBM DB2 to BigQuery, improving query speed by up to 70%.",
      "Implemented validation, reconciliation, and quality checks to improve reliability and reporting accuracy."
    ]
  },
  {
    role: "Research Assistant",
    org: "Southern Methodist University",
    time: "Aug 2024 – May 2025",
    location: "Dallas, TX",
    points: [
      "Cleaned and analyzed 30k+ job postings using Python, pandas, NumPy, and SQL.",
      "Prepared structured datasets for reporting, analytics, and machine learning experiments.",
      "Documented feature definitions, assumptions, and validation logic for reproducible workflows."
    ]
  },
  {
    role: "Software Engineer Intern",
    org: "Bhartiya Tech IT Solution",
    time: "Jun 2022 – Aug 2022",
    location: "Noida, India",
    points: [
      "Developed Java features and SQL-backed internal workflows for operations and reporting.",
      "Improved backend maintainability through reusable modules, testing, and debugging support."
    ]
  }
] as const;

const EDUCATION = [
  {
    school: "Southern Methodist University",
    degree: "Master of Science in Computer Science",
    grade: "GPA: 3.9/4.0",
    time: "Aug 2024 – May 2026",
    location: "Dallas, TX"
  },
  {
    school: "IMS Engineering College",
    degree: "Bachelor of Science in Computer Science",
    grade: "GPA: 8.03/10.0",
    time: "Aug 2019 – Jun 2023",
    location: "UP, India"
  }
] as const;

const PROJECTS = [
  {
    title: "Operational Systems Data Integration Pipeline",
    stack: "Python · SQL · pandas · Azure SQL · AWS",
    summary:
      "Built ETL/ELT pipelines to ingest, clean, and integrate operational data with validation and reconciliation checks."
  },
  {
    title: "Cloud Data Warehouse Migration",
    stack: "Python · SQL · BigQuery · DB2",
    summary:
      "Migrated enterprise analytics workloads from IBM DB2 to BigQuery with transformed SQL logic and performance tuning."
  },
  {
    title: "Data Quality and Governance Framework",
    stack: "Python · SQL · Airflow",
    summary:
      "Automated data freshness, null, duplicate, and schema checks with monitoring workflows and alerting."
  },
  {
    title: "Data Warehouse Modeling Pipeline",
    stack: "SQL · Azure SQL · BigQuery · dbt",
    summary:
      "Designed analytics-ready models and reporting tables using star-schema concepts and reusable transformations."
  },
  {
    title: "API-Based Data Integration Pipeline",
    stack: "Python · REST APIs · SQL · JSON",
    summary:
      "Built resilient API ingestion workflows with retry logic, schema validation, and standardized downstream records."
  }
] as const;

export default function Home() {
  return (
    <main className={styles.page}>
      <VideoIntro />
      <section id="next-section" className={styles.section}>
        <div className={styles.container}>
          <p className={styles.kicker}>Profile</p>
          <h2>Data Engineer delivering cloud-first pipelines and trusted analytics datasets.</h2>
          <p className={styles.lead}>
            I specialize in production ETL/ELT, cloud warehouse migration, data quality automation, and
            analytics-ready modeling using Python, SQL, PySpark, Databricks, Snowflake, BigQuery, AWS,
            Airflow, and dbt.
          </p>
          <div className={styles.statRow}>
            <article className={styles.statCard}>
              <h3>50+</h3>
              <p>analytics workloads migrated</p>
            </article>
            <article className={styles.statCard}>
              <h3>70%</h3>
              <p>query performance improvement</p>
            </article>
            <article className={styles.statCard}>
              <h3>30k+</h3>
              <p>records analyzed in research datasets</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.kicker}>Work Experience</p>
          <div className={styles.timeline}>
            {EXPERIENCE.map((item) => (
              <article key={`${item.org}-${item.role}`} className={styles.card}>
                <header className={styles.cardHeader}>
                  <h3>
                    {item.role} · {item.org}
                  </h3>
                  <span>
                    {item.time} · {item.location}
                  </span>
                </header>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.kicker}>Education</p>
          <div className={styles.grid}>
            {EDUCATION.map((item) => (
              <article key={item.school} className={styles.card}>
                <header className={styles.cardHeader}>
                  <h3>{item.school}</h3>
                  <span>
                    {item.time} · {item.location}
                  </span>
                </header>
                <p>{item.degree}</p>
                <p className={styles.grade}>{item.grade}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.kicker}>Projects</p>
          <div className={styles.projectGrid}>
            {PROJECTS.map((project) => (
              <article key={project.title} className={styles.projectCard}>
                <h3>{project.title}</h3>
                <p className={styles.projectStack}>{project.stack}</p>
                <p>{project.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.contactCard}>
            <p className={styles.kicker}>Contact</p>
            <h2>Let’s build reliable data platforms together.</h2>
            <p className={styles.lead}>
              Open to Data Engineer and Analytics Engineering opportunities where scalable pipelines,
              quality-first architecture, and measurable business impact matter.
            </p>
            <div className={styles.contactLinks}>
              <a href="mailto:aakhyac@smu.edu">aakhyac@smu.edu</a>
              <a href="https://linkedin.com/in/aakhya-chaudhary" target="_blank" rel="noreferrer">
                linkedin.com/in/aakhya-chaudhary
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
