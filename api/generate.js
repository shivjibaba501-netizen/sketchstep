
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { image, level = "Beginner", medium = "Pencil", notes = "" } =
      req.body || {};

    if (!image) {
      return res.status(400).json({ error: "Please upload an image." });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: [{
          role: "user",
          content: [
            {
              type: "input_text",
              text: `Create a beginner-friendly drawing tutorial based on this reference image.
Level: ${level}
Medium: ${medium}
Extra notes: ${notes}

Return ONLY valid JSON with these keys:
title, overview, materials, steps, tips.
Make 7 to 10 clear steps. Each step must have a title and detailed instructions.
Explain basic shapes, proportions, outlines, details and shading where relevant.
Keep the instructions easy for a beginner to follow.`
            },
            {
              type: "input_image",
              image_url: image
            }
          ]
        }],
        text: { format: { type: "json_object" } }
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "AI request failed."
      });
    }

    const result = JSON.parse(data.output_text);
    return res.status(200).json(result);

  } catch (error) {
    return res.status(500).json({
      error: error.message || "Something went wrong."
    });
  }
}
