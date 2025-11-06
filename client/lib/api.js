import { config } from '../app/config';

export async function getUsers() {
  try {
    const res = await fetch(`${config.API_BASE_URL}/users`);
    return await res.json();
  } catch (e) {
    console.error('API error:', e);
    return [];
  }
}

export default { getUsers };