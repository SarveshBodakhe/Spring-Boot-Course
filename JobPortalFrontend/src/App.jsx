
import { useEffect, useState } from "react";

import {
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
  useSearchParams
} from "react-router-dom";

import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  searchJobs
} from "./api";

// Available technology stacks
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

// =========================================
// HEADER
// =========================================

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

// =========================================
// HOME
// =========================================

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

          <Link to="/viewalljobs" className="button primary">
            View All Jobs →
          </Link>

          <Link to="/addjobs" className="button secondary">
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

// =========================================
// REUSABLE JOB FORM
// Used by AddJob and EditJob
// =========================================

function JobForm({ existingJob = null, isEdit = false }) {

  const navigate = useNavigate();

  const [form, setForm] = useState({

    postId: existingJob?.postId ?? "",

    postProfile: existingJob?.postProfile ?? "",

    postDesc: existingJob?.postDesc ?? "",

    reqExperience: existingJob?.reqExperience ?? "",

    postTechStack: existingJob?.postTechStack ?? []

  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  // Update form whenever existing job is loaded
  useEffect(() => {

    if (existingJob) {

      setForm({
        postId: existingJob.postId,
        postProfile: existingJob.postProfile,
        postDesc: existingJob.postDesc,
        reqExperience: existingJob.reqExperience,
        postTechStack: existingJob.postTechStack || []
      });

    }

  }, [existingJob]);

  // Handle text inputs
  function handleChange(event) {

    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  // Handle multiple technology selections
  function handleTechStack(technology) {

    setForm(previous => ({

      ...previous,

      postTechStack: previous.postTechStack.includes(technology)

        ? previous.postTechStack.filter(
            item => item !== technology
          )

        : [...previous.postTechStack, technology]

    }));
  }

  // Submit form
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

      if (isEdit) {

        // PUT API
        await updateJob(job);

        navigate(
          `/success?postId=${encodeURIComponent(job.postId)}&updated=true`
        );

      } else {

        // POST API
        await createJob(job);

        navigate(
          `/success?postId=${encodeURIComponent(job.postId)}&created=true`
        );

      }

    } catch (err) {

      setError(err.message || "Something went wrong.");

    } finally {

      setLoading(false);

    }
  }

  return (

    <main className="page-container">

      <div className="page-heading">

        <span className="eyebrow">
          {isEdit ? "UPDATE OPPORTUNITY" : "CREATE AN OPPORTUNITY"}
        </span>

        <h1>
          {isEdit ? "Edit Job Post" : "Post a new job"}
        </h1>

        <p>
          {isEdit
            ? "Update the details of your existing job."
            : "Fill in the details below to publish your job opening."}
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
              min="1"
              step="1"
              required
              disabled={isEdit}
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
              placeholder="Describe the job responsibilities..."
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

            {TECH_STACKS.map(technology => (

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
            {loading
              ? "Please wait..."
              : isEdit
                ? "Update Job Post →"
                : "Submit Job Post →"}
          </button>

        </div>

      </form>

    </main>
  );
}

// =========================================
// ADD JOB
// =========================================

function AddJob() {

  return <JobForm />;
}

// =========================================
// EDIT JOB
// =========================================

function EditJob() {

  const { postId } = useParams();

  const [job, setJob] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;

    getJobById(postId)

      .then(data => {

        if (active) {

          if (!data) {
            setError("Job not found.");
          } else {
            setJob(data);
          }

        }

      })

      .catch(err => {

        if (active) {
          setError(err.message || "Unable to fetch job.");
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

        <p className="error-message">
          {error || "Job not found."}
        </p>

        <Link to="/viewalljobs" className="button secondary">
          Back to All Jobs
        </Link>

      </main>
    );

  }

  return <JobForm existingJob={job} isEdit={true} />;
}

// =========================================
// ALL JOBS
// =========================================

function AllJobs() {

  const [jobs, setJobs] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const [searching, setSearching] = useState(false);

  // Load all jobs initially
  async function loadAllJobs() {

    setLoading(true);

    setError("");

    try {

      const data = await getAllJobs();

      setJobs(Array.isArray(data) ? data : []);

    } catch (err) {

      setError(err.message || "Unable to load jobs.");

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {

    loadAllJobs();

  }, []);

  // Search jobs by keyword
  async function handleSearch(event) {

    event.preventDefault();

    const searchTerm = keyword.trim();

    if (!searchTerm) {

      await loadAllJobs();

      return;
    }

    setSearching(true);

    setError("");

    setMessage("");

    try {

      const data = await searchJobs(searchTerm);

      setJobs(Array.isArray(data) ? data : []);

      if (!data || data.length === 0) {

        setMessage(`No jobs found for "${searchTerm}".`);

      }

    } catch (err) {

      setError(err.message || "Search failed.");

    } finally {

      setSearching(false);

    }
  }

  // Delete job
  async function handleDelete(postId) {

    const confirmed = window.confirm(
      `Are you sure you want to delete Job ID ${postId}?`
    );

    if (!confirmed) {
      return;
    }

    setError("");

    setMessage("");

    try {

      // DELETE API
      await deleteJob(postId);

      // Refresh current search or full job list
      if (keyword.trim()) {

        const data = await searchJobs(keyword.trim());

        setJobs(Array.isArray(data) ? data : []);

      } else {

        await loadAllJobs();

      }

      setMessage(`Job ID ${postId} deleted successfully.`);

    } catch (err) {

      setError(err.message || "Unable to delete job.");

    }
  }

  // Clear search
  async function clearSearch() {

    setKeyword("");

    setMessage("");

    await loadAllJobs();
  }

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

      {/* Search section */}

      <form className="search-form" onSubmit={handleSearch}>

        <div className="search-input-wrapper">

          <span className="search-icon">⌕</span>

          <input
            type="text"
            value={keyword}
            onChange={event => setKeyword(event.target.value)}
            placeholder="Search by job profile, description or keyword..."
          />

        </div>

        <button
          className="button primary"
          type="submit"
          disabled={searching}
        >
          {searching ? "Searching..." : "Search"}
        </button>

        <button
          className="button secondary"
          type="button"
          onClick={clearSearch}
        >
          Clear
        </button>

      </form>

      {message && (
        <p className="success-message">
          {message}
        </p>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {loading && (
        <p className="status-message">
          Loading jobs...
        </p>
      )}

      {!loading && jobs.length === 0 && !error && (

        <div className="empty-state">

          <div className="feature-icon blue">⌕</div>

          <h2>No jobs found</h2>

          <p>
            Try another keyword or add a new job.
          </p>

          <Link to="/addjobs" className="button primary">
            Add a Job
          </Link>

        </div>

      )}

      {!loading && jobs.length > 0 && (

        <section className="jobs-grid">

          {jobs.map(job => (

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

                {(job.postTechStack || []).map(tech => (

                  <span className="tag" key={tech}>
                    {tech}
                  </span>

                ))}

              </div>

              <div className="job-actions">

                <Link
                  className="button secondary"
                  to={`/editjobs/${job.postId}`}
                >
                  ✎ Edit
                </Link>

                <button
                  className="button delete-button"
                  onClick={() => handleDelete(job.postId)}
                >
                  <span>Delete</span>
                </button>

              </div>

            </article>

          ))}

        </section>

      )}

    </main>
  );
}

// =========================================
// SUCCESS PAGE
// =========================================

function Success() {

  const [searchParams] = useSearchParams();

  const postId = searchParams.get("postId");

  const isCreated = searchParams.get("created") === "true";

  const isUpdated = searchParams.get("updated") === "true";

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

    getJobById(postId)

      .then(data => {

        if (active) {

          if (!data) {
            setError("Job not found.");
          } else {
            setJob(data);
          }

        }

      })

      .catch(err => {

        if (active) {
          setError(err.message || "Unable to fetch job details.");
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

        <p className="error-message">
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
          {isCreated
            ? "Job post submitted!"
            : isUpdated
              ? "Job post updated!"
              : "Job Details"}
        </h1>

        <p className="success-subtitle">
          {isCreated
            ? "Your job has been added successfully."
            : isUpdated
              ? "Your job details have been updated successfully."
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

              {(job.postTechStack || []).map(tech => (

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

// =========================================
// NOT FOUND
// =========================================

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

// =========================================
// MAIN APP
// =========================================

export default function App() {

  return (

    <>

      <Header />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/home" element={<Home />} />

        <Route path="/addjobs" element={<AddJob />} />

        <Route path="/viewalljobs" element={<AllJobs />} />

        <Route path="/editjobs/:postId" element={<EditJob />} />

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