const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');

const app = express();
app.use(express.json());

// Endpoint to fetch performance and SEO data
app.post('/analyze', async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    // Fetch SEO data using cheerio
    const seoData = await getSEOData(url);

    // Fetch performance data using lighthouse
    const performanceData = await getPerformanceData(url);

    res.json({ seo: seoData, performance: performanceData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Function to fetch SEO data
async function getSEOData(url) {
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);

  const title = $('title').text();
  const metaDescription = $('meta[name="description"]').attr('content');
  const h1 = $('h1').text();
  const h2 = $('h2').text();

  return {
    title,
    metaDescription,
    h1,
    h2,
  };
}

// Function to fetch performance data using Lighthouse
async function getPerformanceData(url) {
  const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });
  const options = { port: chrome.port, output: 'json', onlyCategories: ['performance'] };
  const runnerResult = await lighthouse(url, options);

  await chrome.kill();

  return runnerResult.lhr.categories.performance;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});