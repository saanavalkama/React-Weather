const API = 'http://localhost:3000/api/favorites';

export async function getFavorites(token) {
  const res = await fetch(`${API}`, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch favorites');
  }
  return await res.json(); // expected array of favorite cities
}

export async function addFavorite(cityName, latitude, longitude, token) {
  const res = await fetch(`${API}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ cityName, latitude, longitude }),
  });
  if (!res.ok) {
    throw new Error('Failed to add favorite');
  }
  return await res.json();
}

export async function removeFavorite(cityId, token) {
  const res = await fetch(`${API}/${cityId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) {
    throw new Error('Failed to remove favorite');
  }
  return null
}
