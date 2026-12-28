export default async function handler(req, res) {
  const {
    q = 'cricket',
    sortBy = 'publishedAt',
    pageSize = '20',
    page = '1',
  } = req.query;

  const apiKey = process.env.NEWS_API_KEY || process.env.REACT_APP_NEWS_API;

  if (!apiKey) {
    return res
      .status(500)
      .json({ status: 'error', message: 'Missing NEWS_API_KEY' });
  }

  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&sortBy=${encodeURIComponent(sortBy)}&pageSize=${encodeURIComponent(pageSize)}&page=${encodeURIComponent(page)}&apiKey=${encodeURIComponent(apiKey)}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (err) {
    return res
      .status(500)
      .json({ status: 'error', message: 'Failed to fetch news' });
  }
}