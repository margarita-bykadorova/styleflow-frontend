const BASE_URL = import.meta.env.VITE_API_URL;
const PAGES_URL = `${BASE_URL}/pages`;

function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(url, options = {}) {
  try {
    const headers = {
      ...getAuthHeaders(),
      ...(options.headers || {}),
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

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

export function getPages() {
  return request(PAGES_URL);
}

export function getPage(id) {
  return request(`${PAGES_URL}/${id}`);
}

export function getPreview(id) {
  return request(`${PAGES_URL}/${id}/preview`)
}

export async function downloadExport(id, mode) {
  const response = await fetch(`${PAGES_URL}/${id}/export/${mode}`, {
    headers: getAuthHeaders()
  });

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`)
  }

  const blob = await response.blob()
  const fileName = response.headers
    .get("Content-Disposition")
    .match(/filename="(.+)"/)[1]

  return { blob, fileName }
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

export async function uploadImage(file) {
  const formData = new FormData()
  formData.append("image", file)

  const res = await fetch(`${BASE_URL}/upload/image`, {
    method: "POST",
    body: formData,
    headers: getAuthHeaders()
  })

  if (!res.ok) {
    throw new Error("Upload failed")
  }

  return res.json()
}

export function auth(mode, email, password) {
  return request(`${BASE_URL}/auth/${mode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
}
