const BASE_URL = import.meta.env.VITE_API_URL;
const PAGES_URL = `${BASE_URL}/pages`;


async function request(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    if (response.status === 204) {
      return null;
    }

    const text = await response.text();
    return text ? JSON.parse(text) : null;

  } catch (err) {
    console.error(err);
    return undefined;
  }
}

export function getPages() {
  return request(PAGES_URL);
}

export function getPage(id) {
  return request(`${PAGES_URL}/${id}`);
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
