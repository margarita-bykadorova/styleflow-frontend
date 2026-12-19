const BASE_URL = import.meta.env.VITE_API_URL;
const PAGES_URL = `${BASE_URL}/pages`;


// --- Generic JSON request helper ---

async function request(url, options = {}, token = null) {
  try {
    const headers = {
      ...(options.headers || {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    const response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });

    if (response.status === 204) {
      return { data: null, error: null };
    }

    const text = await response.text();
    let parsed = null;

    try {
      parsed = text ? JSON.parse(text) : null;
    } catch {
      parsed = null;
    }

    if (!response.ok) {
      return {
        data: null,
        error: {
          status: response.status,
          message: parsed?.error || `HTTP ${response.status}`,
        },
      };
    }

    return { data: parsed, error: null };

  } catch (err) {
    console.error(err);

    return {
      data: null,
      error: {
        status: 0,
        message: "Network error",
      },
    };
  }
}


// --- Pages API ---

export function getPages(token) {
  return request(PAGES_URL, {}, token);
}

export function getPage(id, token) {
  return request(`${PAGES_URL}/${id}`, {}, token);
}

export function getPreview(id, token) {
  return request(`${PAGES_URL}/${id}/preview`, {}, token);
}

export function createPage(name, token) {
  return request(PAGES_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      data: { version: 1, children: [] },
      thumbnail: null,
    }),
  }, token);
}

export function deletePage(id, token) {
  return request(`${PAGES_URL}/${id}`, { method: "DELETE" }, token);
}

export function updatePage(id, page, token) {
  return request(`${PAGES_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: page.name,
      data: page.data,
      thumbnail: page.thumbnail ?? null,
    }),
  }, token);
}


// --- File requests ---

export function uploadImage(file, token) {
  const formData = new FormData();
  formData.append("image", file);

  return request(`${BASE_URL}/upload/image`, {
    method: "POST",
    body: formData,
  }, token);
}

export function uploadThumbnail(pageId, file, token) {
  const formData = new FormData()
  formData.append("thumbnail", file)

  return request(`${BASE_URL}/upload/thumbnail/${pageId}`, {
    method: "POST",
    body: formData,
  }, token)
}

export async function downloadExport(id, mode, token) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  try {
    const response = await fetch(`${PAGES_URL}/${id}/export/${mode}`, {
      headers,
      credentials: "include",
    });

    if (!response.ok) {
      return {
        data: null,
        error: {
          status: response.status,
          message: `HTTP ${response.status}`,
        },
      };
    }

    const blob = await response.blob();
    const contentDisposition = response.headers.get("Content-Disposition");
    const fileName = contentDisposition?.match(/filename="([^"]+)"/)?.[1] || `export.${mode}`;

    return {
      data: { blob, fileName },
      error: null,
    };

  } catch (err) {
    console.error(err);

    return {
      data: null,
      error: {
        status: 0,
        message: "Network error",
      },
    };
  }
}


// --- Auth API ---

export function loginRequest(email, password) {
  return request(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export function signupRequest(email, password) {
  return request(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export function demoRequest() {
  return request(`${BASE_URL}/auth/demo`, {
    method: "POST",
  });
}

export function refreshRequest() {
  return request(`${BASE_URL}/auth/refresh`, {
    method: "POST",
  });
}

export function logoutRequest(token) {
  return request(`${BASE_URL}/auth/logout`, {
    method: "POST",
  }, token);
}


// --- AI API ---

export function getStyleSuggestion(messages, page, sessionId, token) {
  return request(`${BASE_URL}/ai/suggestion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, page, sessionId }),
  }, token);
}
