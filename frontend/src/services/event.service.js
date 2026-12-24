const URL = `${import.meta.env.VITE_API_URL}/events`;

// fetch does NOT throw on 400/404/500, so check res.ok ourselves
const handle = async (res) => {
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
};

export const getEvents = () => fetch(URL).then(handle);

export const addEvent = (event) =>
  fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  }).then(handle);

export const deleteEvent = (id) =>
  fetch(`${URL}/${id}`, { method: "DELETE" }).then(handle);
