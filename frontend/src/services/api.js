import * as SecureStore from 'expo-secure-store';

// Android phone: set EXPO_PUBLIC_API_URL to your computer's LAN IP.
// Example: http://192.168.1.5:5000/api
// Android emulator: http://10.0.2.2:5000/api
// Browser/local computer: http://localhost:5000/api
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api';

const TOKEN_KEY = 'medassist_patient_jwt';

export async function saveAuthToken(token) {
  if (!token) throw new Error('The server did not return an authentication token.');
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getAuthToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearAuthToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, auth = true } = options;
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  if (auth) {
    const token = await getAuthToken();
    if (!token) throw new Error('Your session has expired. Please log in again.');
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error(`Cannot connect to MedAssist backend at ${API_BASE_URL}. Check the server, network and API URL.`);
  }

  const text = await response.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; }
  catch { data = { message: text || 'Unexpected server response.' }; }

  if (!response.ok) {
    if (response.status === 401) await clearAuthToken();
    throw new Error(data.message || `Request failed (${response.status}).`);
  }
  return data;
}
