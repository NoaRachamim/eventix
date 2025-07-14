export const getTokenForEvent=async(eventId: string): Promise<string>=> {
  const response = await fetch(`http://localhost:3001/api/share-link/token/${eventId}`);

  const json = await response.json();

  if (!response.ok || !json.success || !json.token) {
    throw new Error(json.error || 'Failed to fetch token');
  }

  return json.token;
}