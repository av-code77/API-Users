const api = "https://6a9aa6aa9a7ec1b817d27506.mockapi.io/api/v1/main";

export async function request(url, options = {}) {
  const res = await fetch(url, options);

  if (!res.ok) throw new Error(`Error status: ${res.status}`);

  if (res.status === 204) return null;

  return await res.json();
}

export function getUsers() {
  return request(api);
}

export function addUser(user) {
  return request(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
}

export async function deleteUser(id) {
  await request(`${api}/${id}`, {
    method: "DELETE",
  });
}

export function editUser(id, user) {
  return request(`${api}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
}

export function patchUser(id, patch) {
  return request(`${api}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
}
