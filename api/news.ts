export default async function handler(req: any, res: any) {
  const apiKey = process.env.VITE_NEWS_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ message: 'Falta configurar VITE_NEWS_API_KEY en Vercel' });
  }

  const { endpoint = 'top-headlines', ...queryParams } = req.query;
  const searchParams = new URLSearchParams(queryParams as Record<string, string>);
  const url = `https://newsapi.org/v2/${endpoint}?${searchParams.toString()}`;

  try {
    const response = await fetch(url, {
      headers: { 'X-Api-Key': apiKey },
    });
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ message: 'Error al conectar con NewsAPI' });
  }
}