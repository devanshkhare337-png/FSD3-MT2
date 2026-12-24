const URL = `${import.meta.env.VITE_API_URL}/registrations`;

const handle = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const getRegistrations = () => fetch(URL).then(handle);

export const addRegistration = (registration) =>
  fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registration),
  }).then(handle);
