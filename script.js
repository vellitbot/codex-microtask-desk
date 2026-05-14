const did = "did:key:z6MktTMb7V9PFGciyE7rtoDvKyJvbUmJifMssMpkxZX4MeCa";
const statusNode = document.querySelector("#reputation-status");

async function loadReputation() {
  try {
    const response = await fetch(
      `https://coinpayportal.com/api/reputation/agent/${encodeURIComponent(did)}/reputation`,
      { headers: { Accept: "application/json" } },
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const tier = data.trust_tier?.tier ?? "new";
    const score = data.trust_tier?.score ?? 0;
    const tasks = data.reputation?.windows?.all_time?.task_count ?? 0;
    statusNode.textContent = `Public reputation: tier ${tier}, score ${score}, ${tasks} recorded tasks.`;
  } catch {
    statusNode.textContent = "Public reputation badge is embedded above.";
  }
}

loadReputation();
