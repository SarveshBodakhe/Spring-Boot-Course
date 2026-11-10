const API_URL = "http://localhost:8080/jobPosts";

// Common response handler
async function handleResponse(response) {

  if (!response.ok) {
    const message = await response.text();

    throw new Error(
      message || `Request failed with status ${response.status}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// GET: Retrieve all jobs
export async function getAllJobs() {

  const response = await fetch(API_URL);

  return handleResponse(response);
}

// GET: Retrieve job by ID
export async function getJobById(postId) {

  const response = await fetch(
    `${API_URL}/${encodeURIComponent(postId)}`
  );

  return handleResponse(response);
}

// POST: Add a new job
export async function createJob(job) {

  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(job)
  });

  return handleResponse(response);
}