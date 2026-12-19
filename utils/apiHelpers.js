// parses the response body manually, because the site may send JSON with a wrong content-type
async function parseBody(response) {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Response is not JSON: ${text.replace(/\s+/g, ' ').slice(0, 300)}`);
  }
}

module.exports = { parseBody };