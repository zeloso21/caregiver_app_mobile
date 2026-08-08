// 백엔드: GCP VM(telegram-claude-bot)에서 돌아가는 caregiver_app Flask API.
// 방화벽 규칙 allow-caregiver-app으로 8090 포트가 이미 열려있음.
// 2026-08-08: 기존 34.9.215.159는 GCP 임시 외부IP라 VM 재시작 시 바뀌어 있었음(실제로 바뀜) —
// 136.64.223.29를 정적IP(telegram-claude-bot-ip)로 승격해서 이제 안 바뀐다.
export const API_BASE = "http://136.64.223.29:8090";

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = "GET", token, body } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    throw new ApiError("서버에 연결할 수 없습니다. 네트워크 상태를 확인해주세요.", 0);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.ok === false) {
    throw new ApiError(data.error || "요청 처리 중 오류가 발생했습니다.", res.status);
  }
  return data;
}

export const api = {
  signup: (phone, password, name) =>
    request("/api/auth/signup", { method: "POST", body: { phone, password, name } }),
  login: (phone, password) =>
    request("/api/auth/login", { method: "POST", body: { phone, password } }),
  createApplication: (token, data) =>
    request("/api/applications", { method: "POST", token, body: data }),
  listApplications: (token) => request("/api/applications", { token }),
  getApplication: (token, id) => request(`/api/applications/${id}`, { token }),
  createMatchingRequest: (data) => request("/api/matching-requests", { method: "POST", body: data }),
};
