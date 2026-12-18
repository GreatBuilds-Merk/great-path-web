// Client helper. Posts a lead to /api/lead. Never throws: returns { ok }.
export async function sendLead(payload) {
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok !== false, reason: data.reason };
  } catch {
    return { ok: false, reason: "network" };
  }
}
