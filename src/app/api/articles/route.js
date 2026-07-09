import Parser from 'rss-parser';
import { NextResponse } from 'next/server';

const parser = new Parser();

export async function GET() {
  try {
    // Attempt to fetch the standard Substack feed URL
    const feed = await parser.parseURL('https://tangent01.substack.com/feed');
    
    const articles = feed.items.slice(0, 3).map(item => ({
      title: item.title,
      summary: (item.contentSnippet || "Read more about this topic on my Substack.").slice(0, 140) + "...",
      link: item.link,
      platform: "Substack",
      date: new Date(item.pubDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    }));

    return NextResponse.json({ articles });
  } catch (error) {
    console.error("Error fetching RSS feed:", error);
    // Fallback to static so the portfolio doesn't break if Substack is down or URL is wrong
    return NextResponse.json({ 
      articles: [
        {
          title: "Why nobody pipes an API straight into a production table",
          summary: "Exploring the API → staging table → production table pattern and why building a buffer is essential for data pipeline reliability.",
          link: "https://substack.com/@tangent01",
          platform: "Substack",
          date: "July 8, 2026"
        }
      ] 
    }, { status: 200 }); 
  }
}
