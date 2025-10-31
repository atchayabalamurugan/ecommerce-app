export function validateApiKey(request) {
  const apiKey = request.headers.get('x-api-key');
  const validKey = process.env.ADMIN_API_KEY || 'admin-secret-key-123';
  return apiKey === validKey;
}

export function createUnauthorizedResponse() {
  return new Response(
    JSON.stringify({ error: 'Unauthorized. Invalid API key.' }),
    { status: 401, headers: { 'Content-Type': 'application/json' } }
  );
}