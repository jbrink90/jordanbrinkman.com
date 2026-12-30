async function updateDownloads(count) {
  try {
    const response = await fetch("https://api.nexusmods.com/v2/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: 'query Downloads { userByName(name: "jbrink90") { uniqueModDownloads } }'
      }),
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) return;
    const result = await response.json();
    const total = result.data?.userByName?.uniqueModDownloads;
    if (Number.isSafeInteger(total) && total >= 0) {
      count.textContent = total.toLocaleString("en-US");
    }
  } catch {
    // Keep the HTML fallback when Nexus is unavailable.
  }
}

const downloadCount = document.querySelector("[data-downloads]");
if (downloadCount) updateDownloads(downloadCount);