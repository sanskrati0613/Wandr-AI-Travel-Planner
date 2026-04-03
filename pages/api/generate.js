// export const config = { runtime: 'edge' }

// export default async function handler(req) {
//   if (req.method !== 'POST') {
//     return new Response('Method Not Allowed', { status: 405 })
//   }

//   const body = await req.json()
//   const { destination, days, budget, style, travelers, interests, special } = body

//   if (!destination || !days || !budget || !style) {
//     return new Response(JSON.stringify({ error: 'Missing required fields' }), {
//       status: 400,
//       headers: { 'Content-Type': 'application/json' },
//     })
//   }

//   const prompt = `You are an expert AI travel planner. Create a detailed, personalized travel plan based on:

// - Destination: ${destination}
// - Number of days: ${days}
// - Budget: ${budget}
// - Travel style: ${style}
// - Travelers: ${travelers}
// - Interests: ${interests || 'general sightseeing'}
// ${special ? `- Special requests: ${special}` : ''}

// Generate a comprehensive travel plan with these sections:

// 🗺️ TRIP OVERVIEW
// Brief summary of what makes this destination special for this traveler.

// 📅 DAY-WISE ITINERARY
// For each day include:
//   - Morning / Afternoon / Evening breakdown
//   - Specific places to visit with brief descriptions
//   - Activities & experiences
//   - Meal recommendations (breakfast, lunch, dinner spots)

// 🏨 WHERE TO STAY
// 2-3 hotel/accommodation recommendations matching the travel style and budget.

// 💰 BUDGET BREAKDOWN
// Estimated costs for: Stay | Food | Transport | Activities | Misc
// Total estimated spend.

// 💎 HIDDEN GEMS
// 2-3 offbeat, unique experiences most tourists miss.

// ✈️ TRAVEL TIPS
// - Best time to visit
// - Local transport options
// - Safety & cultural tips
// - Must-pack items
// - One insider local tip

// Keep the tone friendly, enthusiastic, and practical. Be specific with place names, food dishes, and realistic costs. Format cleanly with emoji section headers.`

//   const apiKey = process.env.GEMINI_API_KEY
//   const geminiRes = await fetch(
//     `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:streamGenerateContent?alt=sse&key=${apiKey}`,
//     {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({
//         contents: [{ role: 'user', parts: [{ text: prompt }] }],
//         generationConfig: { maxOutputTokens: 2500, temperature: 0.8 },
//       }),
//     }
//   )

//   if (!geminiRes.ok) {
//     const err = await geminiRes.text()
//     return new Response(JSON.stringify({ error: err }), {
//       status: geminiRes.status,
//       headers: { 'Content-Type': 'application/json' },
//     })
//   }

//   // Transform Gemini SSE stream → plain text stream for the frontend
//   const encoder = new TextEncoder()
//   const stream = new ReadableStream({
//     async start(controller) {
//       const reader = geminiRes.body.getReader()
//       const decoder = new TextDecoder()
//       let buffer = ''

//       while (true) {
//         const { done, value } = await reader.read()
//         if (done) break
//         buffer += decoder.decode(value, { stream: true })
//         const lines = buffer.split('\n')
//         buffer = lines.pop() // keep incomplete line

//         for (const line of lines) {
//           if (!line.startsWith('data: ')) continue
//           const data = line.slice(6).trim()
//           if (!data || data === '[DONE]') continue
//           try {
//             const parsed = JSON.parse(data)
//             const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text
//             if (text) {
//               controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'content_block_delta', delta: { text } })}\n\n`))
//             }
//           } catch (_) {}
//         }
//       }
//       controller.enqueue(encoder.encode('data: [DONE]\n\n'))
//       controller.close()
//     },
//   })

//   return new Response(stream, {
//     headers: {
//       'Content-Type': 'text/event-stream',
//       'Cache-Control': 'no-cache',
//     },
//   })
// }




// export const config = { runtime: 'edge' }

// export default async function handler(req, res) {
//   try {
//     if (req.method !== 'POST') {
//       return res.status(405).json({ error: 'Method Not Allowed' })
//     }

//     const {
//       destination,
//       days,
//       budget,
//       style,
//       travelers,
//       interests,
//       special,
//     } = req.body

//     if (!destination || !days || !budget || !style) {
//       return res.status(400).json({ error: 'Missing required fields' })
//     }

//     const apiKey = process.env.GEMINI_API_KEY
//     if (!apiKey) {
//       return res.status(500).json({ error: 'Missing GEMINI_API_KEY' })
//     }

//     const prompt = `You are an expert AI travel planner...

// Destination: ${destination}
// Days: ${days}
// Budget: ${budget}
// Style: ${style}
// Travelers: ${travelers}
// Interests: ${interests || 'general sightseeing'}
// ${special ? `Special: ${special}` : ''}`

// const resAI = await fetch("https://openrouter.ai/api/v1/chat/completions", {
//   method: "POST",
//   headers: {
//     "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
//     "Content-Type": "application/json",
//   },
//   body: JSON.stringify({
//     model: "mistralai/mistral-7b-instruct", // FREE model
//     messages: [
//       {
//         role: "user",
//         content: prompt,
//       },
//     ],
//   }),
// });

// const data = await resAI.json();

// const text = data.choices?.[0]?.message?.content || "No response";

//     const text =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text ||
//       JSON.stringify(data)

//     return res.status(200).json({ result: text })
//   } catch (error) {
//     console.error(error)
//     return res.status(500).json({ error: 'Internal server error' })
//   }
// }


export default async function handler(req, res) {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method Not Allowed' })
    }

    const {
      destination,
      days,
      budget,
      style,
      travelers,
      interests,
      special,
    } = req.body

    if (!destination || !days || !budget || !style) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const apiKey = process.env.OPENROUTER_API_KEY
    if (!apiKey) {
      return res.status(500).json({ error: 'Missing OPENROUTER_API_KEY' })
    }

    const prompt = `You are an expert AI travel planner.

Destination: ${destination}
Days: ${days}
Budget: ${budget}
Style: ${style}
Travelers: ${travelers}
Interests: ${interests || 'general sightseeing'}
${special ? `Special: ${special}` : ''}

Create a detailed day-wise travel itinerary.`

    const resAI = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
  "Content-Type": "application/json",
  "HTTP-Referer": "http://localhost:3000",
  "X-Title": "AI Travel Planner",
      },
      body: JSON.stringify({
        model: "openrouter/auto",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    })

    const data = await resAI.json()

    console.log("AI Response:", data)

    const text =
      data?.choices?.[0]?.message?.content || "No response generated"

    return res.status(200).json({ result: text })

  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}