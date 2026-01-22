const URL = "https://css-visual-page-designer-backend.onrender.com/pages"

export async function getPages(){
  try {
    const response = await fetch(URL)
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  } catch(err) {
    console.error(err)
  }
}

export async function createPage(name) {
  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        data: {}
      })
    })
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  } catch(err) {
    console.error(err)
  }
}

