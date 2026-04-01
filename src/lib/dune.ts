const DUNE_API_KEY = process.env.DUNE_API_KEY!
const BASE = 'https://api.dune.com/api/v1'

interface ExecutionResponse {
  execution_id: string
  state: 'QUERY_STATE_PENDING' | 'QUERY_STATE_EXECUTING' | 'QUERY_STATE_COMPLETED' | 'QUERY_STATE_FAILED'
}

interface ExecutionResult {
  result: {
    rows: any[]
  }
  next_offset: number | null
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export async function runDuneQuery(sql: string): Promise<any[]> {
  // Step 1: Execute the query
  const executeResponse = await fetch(`${BASE}/sql/execute`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Dune-Api-Key': DUNE_API_KEY,
    },
    body: JSON.stringify({
      query_sql: sql,
      is_private: false,
    }),
  })

  if (!executeResponse.ok) {
    throw new Error(`Dune execute failed: ${executeResponse.statusText}`)
  }

  const executeData: ExecutionResponse = await executeResponse.json()
  const executionId = executeData.execution_id

  // Step 2: Poll for completion
  let state = executeData.state
  while (state !== 'QUERY_STATE_COMPLETED') {
    if (state === 'QUERY_STATE_FAILED') {
      throw new Error('Dune query execution failed')
    }

    await sleep(1000) // Poll every second

    const statusResponse = await fetch(`${BASE}/execution/${executionId}/status`, {
      headers: {
        'X-Dune-Api-Key': DUNE_API_KEY,
      },
    })

    if (!statusResponse.ok) {
      throw new Error(`Dune status check failed: ${statusResponse.statusText}`)
    }

    const statusData: ExecutionResponse = await statusResponse.json()
    state = statusData.state
  }

  // Step 3: Fetch results with pagination
  const allRows: any[] = []
  let offset = 0
  let hasMore = true

  while (hasMore) {
    const resultsResponse = await fetch(
      `${BASE}/execution/${executionId}/results?limit=1000&offset=${offset}`,
      {
        headers: {
          'X-Dune-Api-Key': DUNE_API_KEY,
        },
      }
    )

    if (!resultsResponse.ok) {
      throw new Error(`Dune results fetch failed: ${resultsResponse.statusText}`)
    }

    const resultsData: ExecutionResult = await resultsResponse.json()
    allRows.push(...resultsData.result.rows)

    if (resultsData.next_offset === null) {
      hasMore = false
    } else {
      offset = resultsData.next_offset
    }
  }

  return allRows
}
