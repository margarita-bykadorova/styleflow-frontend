const URL = "https://css-visual-page-designer-backend.onrender.com/pages"

async function request(url, options = {}) {
  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    // If endpoint returns no body (DELETE)
    if (response.status === 204) {
      return null;
    }

    return response.json();
  } catch (err) {
    console.error(err);
    return undefined;
  }
}

export function getPages() {
  return request(URL);
}

export function createPage(name) {
  return request(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, data: {} }),
  });
}

export function deletePage(id) {
  return request(`${URL}/${id}`, {
    method: "DELETE",
  });
}