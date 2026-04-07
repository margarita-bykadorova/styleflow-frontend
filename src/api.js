const BASE_URL = import.meta.env.VITE_API_URL;
const PAGES_URL = `${BASE_URL}/pages`;


// --- Auth helpers ---

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function refreshAccessToken() {
  const response = await fetch(`${BASE_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    return null;
  }

  const text = await response.text();
  const parsed = text ? JSON.parse(text) : null;

  return parsed?.accessToken || null;
}

async function fetchWithAuth(url, options = {}, retry = true) {
  const headers = {
    ...getAuthHeaders(),
    ...(options.headers || {}),
  };

  let response = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  if (response.status === 401 && retry) {
    const newAccessToken = await refreshAccessToken();

    if (!newAccessToken) {
      localStorage.removeItem("token");
      return response;
    }

    localStorage.setItem("token", newAccessToken);

    response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        Authorization: `Bearer ${newAccessToken}`,
      },
      credentials: "include",
    });
  }

  return response;
}


// --- Generic JSON request helper ---

async function request(url, options = {}) {
  try {
    const response = await fetchWithAuth(url, options);

    if (response.status === 204) {
      return { data: null, error: null };
    }

    const text = await response.text();
    const parsed = text ? JSON.parse(text) : null;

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

export function getPages() {
  return request(PAGES_URL);
}

export function getPage(id) {
  return request(`${PAGES_URL}/${id}`);
}

export function getPreview(id) {
  return request(`${PAGES_URL}/${id}/preview`);
}

export function createPage(name) {
  return request(PAGES_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, data: { version: 1, sections: [] } }),
  });
}

export function deletePage(id) {
  return request(`${PAGES_URL}/${id}`, {
    method: "DELETE",
  });
}

export function updatePage(id, page) {
  return request(`${PAGES_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: page.name,
      data: page.data,
    }),
  });
}


// --- File requests ---

export async function downloadExport(id, mode) {
  const response = await fetchWithAuth(`${PAGES_URL}/${id}/export/${mode}`)

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`)
  }

  const blob = await response.blob();
  const contentDisposition = response.headers.get("Content-Disposition");
  const fileName = contentDisposition?.match(/filename="([^"]+)"/)?.[1] || `export.${mode}`;

  return { blob, fileName };
}

export async function uploadImage(file) {
  const formData = new FormData()
  formData.append("image", file)

  const response = await fetchWithAuth(`${BASE_URL}/upload/image`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const text = await response.text();
    const parsed = text ? JSON.parse(text) : null;
    throw new Error(parsed?.error || "Upload failed");
  }

  return response.json()
}


// --- Auth API ---

export function auth(mode, email, password) {
  return request(`${BASE_URL}/auth/${mode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}

export function logout() {
  return request(`${BASE_URL}/auth/logout`, {
    method: "POST",
  });
}
