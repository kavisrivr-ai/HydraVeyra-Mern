
const mongoose = require("mongoose");
const Task = require("../models/Task");

// ==========================================
// 1. EXISTING OPENAI TASK SUMMARIZATION
// ==========================================

const summarizeTask = async (req, res, next) => {
  try {
    const { taskId } = req.body;

    if (!taskId || !mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Valid taskId is required"
      });
    }

    const filter = { _id: taskId };

    if (req.user.role !== "admin") {
      filter.user = req.user._id;
    }

    const task = await Task.findOne(filter);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found or access denied"
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: "AI API key is not configured"
      });
    }

    const taskDetails = `
Task Title: ${task.title}

Description: ${task.description || "No description"}

Status: ${task.status}

Priority: ${task.priority}

Due Date: ${
      task.dueDate
        ? task.dueDate.toISOString().slice(0, 10)
        : "Not specified"
    }
`;

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
          temperature: 0.2,
          max_tokens: 250,
          messages: [
            {
              role: "system",
              content: `
You are a project task assistant.

Summarize the task clearly.

Include:
1. Objective
2. Important details
3. Key actions
4. Suggested next steps

Do not invent information.
`
            },
            {
              role: "user",
              content: taskDetails
            }
          ]
        }),
        signal: AbortSignal.timeout(30000)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("OpenAI Error:", result.error?.message);

      return res.status(502).json({
        success: false,
        message: "AI service failed to generate summary"
      });
    }

    const summary =
      result.choices?.[0]?.message?.content?.trim();

    if (!summary) {
      return res.status(502).json({
        success: false,
        message: "Empty AI response"
      });
    }

    task.aiSummary = summary;
    task.aiSummaryUpdatedAt = new Date();

    await task.save();

    return res.status(200).json({
      success: true,
      message: "AI summary saved in MongoDB Atlas",
      taskId: task._id,
      summary: task.aiSummary,
      updatedAt: task.aiSummaryUpdatedAt
    });

  } catch (error) {
    if (error.name === "TimeoutError") {
      return res.status(504).json({
        success: false,
        message: "AI request timed out"
      });
    }

    next(error);
  }
};


// ==========================================
// 2. NEW GEMINI HYDRAVEYRA CHATBOT
// ==========================================

const askAI = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (
      !question ||
      typeof question !== "string" ||
      !question.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question"
      });
    }

    if (question.trim().length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Question must not exceed 2000 characters"
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: "Gemini API key is not configured"
      });
    }

    const prompt = `
You are HydraVeyra AI, an assistant for a river and water quality monitoring platform.

Your responsibilities:
1. Explain river water quality concepts.
2. Explain pH, turbidity and temperature.
3. Help users understand water sample readings.
4. Explain water quality monitoring.
5. Help users understand HydraVeyra features.
6. Give clear and beginner-friendly answers.

Important rules:
- Do not invent river readings or sample records.
- Do not claim to access actual database records.
- If actual project data is requested but not provided, explain this limitation.
- Use simple language.

User question:
${question.trim()}
`;

    const model =
      process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 800
          }
        }),
        signal: AbortSignal.timeout(30000)
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error(
        "Gemini API Error:",
        result.error?.message
      );

      return res.status(502).json({
        success: false,
        message: "Gemini AI service failed. Please try again."
      });
    }

    const answer = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      return res.status(502).json({
        success: false,
        message: "Gemini returned an empty response"
      });
    }

    return res.status(200).json({
      success: true,
      answer
    });

  } catch (error) {
    console.error("HydraVeyra AI Error:", error.message);

    if (
      error.name === "TimeoutError" ||
      error.name === "AbortError"
    ) {
      return res.status(504).json({
        success: false,
        message: "Gemini request timed out"
      });
    }

    next(error);
  }
};


// ==========================================
// EXPORT BOTH FUNCTIONS
// ==========================================

module.exports = {
  summarizeTask,
  askAI
};
