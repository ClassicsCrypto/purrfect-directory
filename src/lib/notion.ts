const NOTION_API_KEY = process.env.NOTION_API_KEY!
const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID!

export async function createFeedbackEntry(data: {
  name?: string
  type: 'bug' | 'new-listing' | 'correction' | 'design'
  message: string
  pageUrl?: string
}): Promise<void> {
  // Determine if this is a simple copy change that can be auto-approved
  const autoApprove = data.type === 'correction' && data.message.length < 100

  const response = await fetch('https://api.notion.com/v1/pages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${NOTION_API_KEY}`,
      'Content-Type': 'application/json',
      'Notion-Version': '2022-06-28',
    },
    body: JSON.stringify({
      parent: { database_id: NOTION_DATABASE_ID },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: data.name || 'Anonymous',
              },
            },
          ],
        },
        Type: {
          select: {
            name: data.type,
          },
        },
        Message: {
          rich_text: [
            {
              text: {
                content: data.message,
              },
            },
          ],
        },
        'Page URL': {
          url: data.pageUrl || null,
        },
        'Auto Approve': {
          checkbox: autoApprove,
        },
        Status: {
          select: {
            name: autoApprove ? 'Approved' : 'Pending',
          },
        },
      },
    }),
  })

  if (!response.ok) {
    throw new Error(`Notion API error: ${response.statusText}`)
  }
}
