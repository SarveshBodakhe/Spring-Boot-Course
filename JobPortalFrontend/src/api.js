
const API_URL = "http://localhost:8080";

// Common response handler
async function handleResponse(response) {

  if (!response.ok) {
    const message = await response.text();

    throw new Error(
      message || `Request failed: ${response.status}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();

  return text ? JSON.parse(text) : null;
}

// 1. GET: Retrieve all jobs
export async function getAllJobs() {

  const response = await fetch(`${API_URL}/jobPosts`);

  return handleResponse(response);
}

// 2. GET: Retrieve a particular job using ID
export async function getJobById(postId) {

  const response = await fetch(
    `${API_URL}/jobPost/${encodeURIComponent(postId)}`
  );

  return handleResponse(response);
}

// 3. POST: Add a new job
export async function createJob(job) {

  const response = await fetch(`${API_URL}/jobPost`, {

    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(job)

  });

  return handleResponse(response);
}

// 4. PUT: Update an existing job
export async function updateJob(job) {

  const response = await fetch(`${API_URL}/jobPost`, {

    method: "PUT",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify(job)

  });

  return handleResponse(response);
}

// 5. DELETE: Delete a job using ID
export async function deleteJob(postId) {

  const response = await fetch(
    `${API_URL}/jobPost/${encodeURIComponent(postId)}`,
    {
      method: "DELETE"
    }
  );

  return handleResponse(response);
}

// 6. GET: Search jobs using keyword
export async function searchJobs(keyword) {

  const response = await fetch(
    `${API_URL}/jobPosts/keyword/${encodeURIComponent(keyword)}`
  );

  return handleResponse(response);
}