const API_URL = import.meta.env.VITE_API_URL;

export async function createAppointment(data) {
  const res = await fetch(`${API_URL}/api/appointments/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Failed to create appointment");
  }

  return res.json();
}

export async function getAppointments() {
  const res = await fetch(`${API_URL}/api/appointments`);
  if (!res.ok) throw new Error("Failed to load appointments");
  return res.json();
}