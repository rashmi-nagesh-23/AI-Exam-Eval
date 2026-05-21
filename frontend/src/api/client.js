const BASE = '/api'

function getToken() {
  return localStorage.getItem('examai_token')
}

async function request(path, options = {}) {
  const token = getToken()
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }))
    throw new Error(err.detail || 'Request failed')
  }
  return res.json()
}

export const authApi = {
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (email, name, password) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify({ email, name, password }) }),
}

export const teacherApi = {
  getProfile: () => request('/teachers/me'),
  updateApiKey: (openai_api_key, openai_model) =>
    request('/teachers/api-key', { method: 'PUT', body: JSON.stringify({ openai_api_key, openai_model }) }),
}

export const examApi = {
  list: () => request('/exams/'),
  get: (id) => request(`/exams/${id}`),
  create: (data) => request('/exams/', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/exams/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/exams/${id}`, { method: 'DELETE' }),
}

export const evaluateApi = {
  submit: (exam_id, student_name, student_answer_text) =>
    request('/evaluate/submit', {
      method: 'POST',
      body: JSON.stringify({ exam_id, student_name, student_answer_text }),
    }),
}

export const resultsApi = {
  getByExam: (exam_id) => request(`/results/exam/${exam_id}`),
  getSubmission: (id) => request(`/results/submission/${id}`),
}
