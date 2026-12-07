
const mongoose = require("mongoose");
const Task = require("../models/Task");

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
      console.error("AI Error:", result.error?.message);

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

module.exports = { summarizeTask };
