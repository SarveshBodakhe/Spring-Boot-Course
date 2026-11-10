
import { useEffect, useState } from "react";

import {
  Link,
  Route,
  Routes,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import {
  getAllJobs,
  getJobById,
  createJob
} from "./api";

// Available technology stack
const TECH_STACKS = [
  "Java",
  "Spring Boot",
  "Spring MVC",
  "Hibernate",
  "React",
  "JavaScript",
  "HTML",
  "CSS",
  "MySQL",
  "MongoDB",
  "Python",
  "Docker",
  "AWS",
  "Kubernetes",
  "Node.js",
  "PostgreSQL"
];

// -----------------------------------------
// Header Component
// -----------------------------------------

function Header() {
  return (
    <header className="header">

      <Link to="/" className="brand">
        <span className="brand-icon">S</span>

        <span>
          Sarvesh <strong>Job Portal</strong>
        </span>
      </Link>

      <nav>
        <Link to="/home">Home</Link>
        <Link to="/viewalljobs">All Jobs</Link>
        <a href="mailto:your-email@example.com">Contact</a>
      </nav>

    </header>
  );
}

// -----------------------------------------
// Home Component
// -----------------------------------------

function Home() {
  return (
    <main>

      <section className="hero">

        <span className="eyebrow">
          YOUR NEXT OPPORTUNITY STARTS HERE
        </span>

        <h1>
          Find the right job.
          <br />
          <span>Build your future.</span>
        </h1>

        <p>
          Discover opportunities, explore technology roles,
          and share new job openings with our community.
        </p>

        <div className="hero-actions">

          <Link
            to="/viewalljobs"
            className="button primary"
          >
            View All Jobs →
          </Link>

          <Link
            to="/addjobs"
            className="button secondary"
          >
            + Add a Job
          </Link>

        </div>

      </section>

      <section className="home-cards">

        <article className="feature-card">

          <div className="feature-icon blue">⌕</div>

          <h2>Explore Jobs</h2>

          <p>
            Browse available jobs and discover roles
            that match your skills.
          </p>

          <Link to="/viewalljobs" className="text-link">
            Explore all jobs →
          </Link>

        </article>

        <article className="feature-card">

          <div className="feature-icon purple">＋</div>

          <h2>Post a Job</h2>

          <p>
            Share a job opening, required experience,
            and technology stack.
          </p>

          <Link to="/addjobs" className="text-link">
            Create a job post →
          </Link>

        </article>

      </section>

    </main>
  );
}

// -----------------------------------------
// Add Job Component
// -----------------------------------------

function AddJob() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    postId: "",
    postProfile: "",
    postDesc: "",
    reqExperience: "",
    postTechStack: []
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle text and number inputs
  function handleChange(event) {

    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Handle multiple technology selections
  function handleTechStack(technology) {

    setForm((previous) => ({

      ...previous,

      postTechStack: previous.postTechStack.includes(technology)

        ? previous.postTechStack.filter(
            (item) => item !== technology
          )

        : [...previous.postTechStack, technology]
    }));
  }

  // Submit job to Spring Boot
  async function handleSubmit(event) {

    event.preventDefault();

    setError("");

    if (form.postTechStack.length === 0) {
      setError("Please select at least one technology.");
      return;
    }

    setLoading(true);

    try {

      const job = {
        ...form,

        postId: Number(form.postId),

        reqExperience: Number(form.reqExperience)
      };

      // Calling Spring Boot POST API
      const savedJob = await createJob(job);

      // Navigate to success page with saved job ID
      navigate(
        `/success?postId=${encodeURIComponent(savedJob.postId)}&created=true`
      );

    } catch (err) {

      setError(
        err.message || "Unable to save the job. Please try again."
      );

    } finally {

      setLoading(false);

    }
  }

  return (

    <main className="page-container">

      <div className="page-heading">

        <span className="eyebrow">
          CREATE AN OPPORTUNITY
        </span>

        <h1>Post a new job</h1>

        <p>
          Fill in the details below to publish your job opening.
        </p>

      </div>

      <form className="form-card" onSubmit={handleSubmit}>

        <h2 className="form-title">
          Job Post Information
        </h2>

        <div className="form-grid">

          <label className="field">

            <span>Post ID *</span>

            <input
              type="number"
              name="postId"
              value={form.postId}
              onChange={handleChange}
              placeholder="e.g. 101"
              min="1"
              step="1"
              required
            />

          </label>

          <label className="field">

            <span>Post Profile *</span>

            <input
              type="text"
              name="postProfile"
              value={form.postProfile}
              onChange={handleChange}
              placeholder="e.g. Java Developer"
              required
            />

          </label>

          <label className="field full-width">

            <span>Post Description *</span>

            <textarea
              name="postDesc"
              value={form.postDesc}
              onChange={handleChange}
              placeholder="Describe the role and responsibilities..."
              rows="5"
              required
            />

          </label>

          <label className="field">

            <span>Required Experience (years) *</span>

            <input
              type="number"
              name="reqExperience"
              value={form.reqExperience}
              onChange={handleChange}
              placeholder="e.g. 2"
              min="0"
              max="50"
              step="1"
              required
            />

          </label>

        </div>

        <div className="field tech-field">

          <span className="field-label">
            Technology Stack *
          </span>

          <p className="field-hint">
            Select all technologies required for this job.
          </p>

          <div className="tech-options">

            {TECH_STACKS.map((technology) => (

              <label className="tech-option" key={technology}>

                <input
                  type="checkbox"
                  checked={form.postTechStack.includes(technology)}
                  onChange={() => handleTechStack(technology)}
                />

                <span>{technology}</span>

              </label>

            ))}

          </div>

        </div>

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <div className="form-footer">

          <p>* Required fields</p>

          <button
            className="button primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Job Post →"}
          </button>

        </div>

      </form>

    </main>
  );
}

// -----------------------------------------
// All Jobs Component
// -----------------------------------------

function AllJobs() {

  const [jobs, setJobs] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    // Calling Spring Boot GET API
    getAllJobs()

      .then((data) => {

        if (active) {
          setJobs(Array.isArray(data) ? data : []);
        }

      })

      .catch((err) => {

        if (active) {
          setError(err.message || "Could not load jobs.");
        }

      })

      .finally(() => {

        if (active) {
          setLoading(false);
        }

      });

    return () => {
      active = false;
    };

  }, []);

  return (

    <main className="page-container">

      <div className="page-heading heading-row">

        <div>

          <span className="eyebrow">
            CAREER OPPORTUNITIES
          </span>

          <h1>Explore all jobs</h1>

          <p>
            Find a role that fits your experience and skills.
          </p>

        </div>

        <Link to="/addjobs" className="button primary">
          + Post a Job
        </Link>

      </div>

      {loading && (
        <p className="status-message">
          Loading jobs...
        </p>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && jobs.length === 0 && (

        <div className="empty-state">

          <div className="feature-icon blue">⌕</div>

          <h2>No jobs posted yet</h2>

          <p>Be the first to share a new opportunity.</p>

          <Link to="/addjobs" className="button primary">
            Add Your First Job
          </Link>

        </div>

      )}

      <section className="jobs-grid">

        {jobs.map((job) => (

          <article className="job-card" key={job.postId}>

            <div className="job-card-top">

              <span className="job-id">
                JOB #{job.postId}
              </span>

              <span className="experience">
                {job.reqExperience} years exp.
              </span>

            </div>

            <h2>{job.postProfile}</h2>

            <p className="job-description">
              {job.postDesc}
            </p>

            <div className="job-tags">

              {(job.postTechStack || []).map((tech) => (

                <span className="tag" key={tech}>
                  {tech}
                </span>

              ))}

            </div>

            <Link
              className="text-link"
              to={`/success?postId=${encodeURIComponent(job.postId)}`}
            >
              View job details →
            </Link>

          </article>

        ))}

      </section>

    </main>
  );
}

// -----------------------------------------
// Success / Job Details Component
// -----------------------------------------

function Success() {

  const [searchParams] = useSearchParams();

  const postId = searchParams.get("postId");

  const isCreated = searchParams.get("created") === "true";

  const [job, setJob] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    if (!postId) {

      setError("No job ID was provided.");

      setLoading(false);

      return () => {
        active = false;
      };
    }

    // Calling Spring Boot GET by ID API
    getJobById(postId)

      .then((data) => {

        if (active) {
          setJob(data);
        }

      })

      .catch((err) => {

        if (active) {
          setError(err.message || "Could not load job details.");
        }

      })

      .finally(() => {

        if (active) {
          setLoading(false);
        }

      });

    return () => {
      active = false;
    };

  }, [postId]);

  if (loading) {

    return (
      <main className="page-container status-message">
        Loading job details...
      </main>
    );

  }

  if (error || !job) {

    return (

      <main className="page-container">

        <p className="error-message" role="alert">
          {error || "Job not found."}
        </p>

        <Link to="/viewalljobs" className="button secondary">
          Back to All Jobs
        </Link>

      </main>

    );

  }

  return (

    <main className="page-container success-container">

      <section className="success-card">

        <div className="success-icon">✓</div>

        <span className="eyebrow">
          JOB POST DETAILS
        </span>

        <h1>
          {isCreated ? "Job post submitted!" : "Job Details"}
        </h1>

        <p className="success-subtitle">
          {isCreated
            ? "Your job has been added successfully."
            : "Here are the details of this job posting."}
        </p>

        <div className="details-list">

          <div className="detail-row">
            <span>Post ID</span>
            <strong>{job.postId}</strong>
          </div>

          <div className="detail-row">
            <span>Post Profile</span>
            <strong>{job.postProfile}</strong>
          </div>

          <div className="detail-row">
            <span>Post Description</span>
            <strong>{job.postDesc}</strong>
          </div>

          <div className="detail-row">
            <span>Required Experience</span>
            <strong>{job.reqExperience} years</strong>
          </div>

          <div className="detail-row">
            <span>Technology Stack</span>

            <div className="job-tags">

              {(job.postTechStack || []).map((tech) => (

                <span className="tag" key={tech}>
                  {tech}
                </span>

              ))}

            </div>
          </div>

        </div>

        <div className="hero-actions">

          <Link to="/viewalljobs" className="button primary">
            View All Jobs
          </Link>

          <Link to="/addjobs" className="button secondary">
            Post Another Job
          </Link>

        </div>

      </section>

    </main>
  );
}

// -----------------------------------------
// 404 Component
// -----------------------------------------

function NotFound() {

  return (

    <main className="page-container empty-state">

      <h1>Page not found</h1>

      <Link to="/home" className="button primary">
        Back to Home
      </Link>

    </main>

  );
}

// -----------------------------------------
// Main Application Component
// -----------------------------------------

export default function App() {

  return (

    <>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/home" element={<Home />} />

        <Route path="/addjobs" element={<AddJob />} />

        <Route path="/viewalljobs" element={<AllJobs />} />

        <Route path="/success" element={<Success />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

      <footer className="footer">

        <p>
          © {new Date().getFullYear()} Sarvesh Job Portal.
          Built with React &amp; Spring Boot.
        </p>

      </footer>

    </>

  );
}
