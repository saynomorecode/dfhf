export async function GET() {
  try {
    const backendUrl = process.env.BACKEND_URL || 'http://localhost:8000';
    const response = await fetch(`${backendUrl}/api/v1/health`, {
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok) {
      return Response.json({ status: 'ok', backend: 'connected' });
    }
  } catch (err) {
    // Backend is down, return fallback status
  }

  return Response.json({ status: 'ok', backend: 'fallback' });
}
