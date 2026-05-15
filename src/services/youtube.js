
const CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID;

export const fetchRecentVideos = async (maxResults = 6) => {
  if (!CHANNEL_ID) {
    console.warn('YouTube Channel ID missing. Using mock data.');
    return null;
  }

  try {
    // We use rss2json to convert the YouTube RSS feed to JSON and bypass CORS issues
    // This allows us to fetch videos without needing a YouTube Data API Key!
    const rssUrl = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`);
    const response = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`);

    if (!response.ok) {
      throw new Error('Failed to fetch videos from RSS feed');
    }

    const data = await response.json();
    
    if (data.status !== 'ok') {
      throw new Error('Failed to parse RSS feed: ' + data.message);
    }

    // YouTube RSS feeds only return the latest 15 videos maximum
    const items = data.items.slice(0, maxResults);

    return items.map(item => {
      // Extract video ID from the link
      const videoIdMatch = item.link.match(/v=([^&]+)/);
      const videoId = videoIdMatch ? videoIdMatch[1] : item.guid.split(':')[2];
      
      // Strip HTML tags from description
      const plainDescription = (item.description || '').replace(/<[^>]*>?/gm, '').trim();

      return {
        id: videoId,
        title: item.title,
        description: plainDescription,
        thumbnail: item.thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        date: new Date(item.pubDate).toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric'
        }),
        duration: 'YouTube Video', // RSS feed doesn't provide exact duration
        link: item.link
      };
    });
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    return null;
  }
};
