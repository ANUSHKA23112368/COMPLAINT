const axios = require("axios");

const DEPARTMENT_RULES = [
    {
        keywords: ["water", "pipeline", "leak", "supply", "sewage"],
        department: "Water Department"
    },
    {
        keywords: ["electricity", "electrical", "voltage", "power", "streetlight"],
        department: "Electricity Department"
    },
    {
        keywords: ["garbage", "waste", "sanitation", "cleanliness", "drain"],
        department: "Sanitation Department"
    },
    {
        keywords: ["road", "traffic", "pothole", "street", "bridge"],
        department: "Public Works Department"
    },
    {
        keywords: ["security", "theft", "crime", "safety"],
        department: "Public Safety Department"
    }
];

const HIGH_PRIORITY_WORDS = [
    "urgent",
    "danger",
    "fire",
    "shock",
    "short circuit",
    "flood",
    "burst",
    "accident",
    "unsafe",
    "collapsed"
];

const MEDIUM_PRIORITY_WORDS = [
    "leak",
    "broken",
    "delay",
    "overflow",
    "garbage",
    "blocked",
    "streetlight",
    "repair"
];

const normaliseText = (value = "") => value.toLowerCase();

const buildSummary = (title = "", description = "") => {
    const text = `${title}. ${description}`.replace(/\s+/g, " ").trim();

    if (!text) {
        return "No complaint summary available.";
    }

    if (text.length <= 170) {
        return text;
    }

    const shortened = text.slice(0, 167).trim();
    const lastSpace = shortened.lastIndexOf(" ");
    const safeLength = lastSpace > 100 ? lastSpace : shortened.length;

    return `${shortened.slice(0, safeLength)}...`;
};

const detectPriority = (payload) => {
    const text = normaliseText(
        `${payload.title || ""} ${payload.description || ""} ${payload.category || ""}`
    );

    if (HIGH_PRIORITY_WORDS.some((word) => text.includes(word))) {
        return "High";
    }

    if (
        MEDIUM_PRIORITY_WORDS.some((word) => text.includes(word))
        || (payload.description || "").length > 220
    ) {
        return "Medium";
    }

    return "Low";
};

const recommendDepartment = (payload) => {
    const text = normaliseText(
        `${payload.title || ""} ${payload.description || ""} ${payload.category || ""}`
    );

    const match = DEPARTMENT_RULES.find((rule) =>
        rule.keywords.some((keyword) => text.includes(keyword))
    );

    if (match) {
        return match.department;
    }

    if (payload.category) {
        return `${payload.category} Department`;
    }

    return "General Support Department";
};

const buildAutoResponse = (payload, analysis) => (
    `Dear ${payload.name || "Citizen"}, your complaint "${payload.title}" has been registered successfully. `
    + `It has been marked as ${analysis.priority} priority and forwarded to the ${analysis.department}. `
    + `Current status: ${payload.status || "Pending"}. Our team will update you soon.`
);

const parseModelResponse = (content = "") => {
    const trimmed = content.trim();
    const jsonBlock = trimmed.startsWith("```")
        ? trimmed.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "")
        : trimmed;

    return JSON.parse(jsonBlock);
};

const buildHeuristicAnalysis = (payload) => {
    const priority = detectPriority(payload);
    const department = recommendDepartment(payload);
    const summary = buildSummary(payload.title, payload.description);

    return {
        priority,
        department,
        summary,
        autoResponse: buildAutoResponse(payload, { priority, department }),
        analysisSource: "Heuristic"
    };
};

const analyzeComplaint = async (payload) => {
    const fallbackAnalysis = buildHeuristicAnalysis(payload);
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
        return fallbackAnalysis;
    }

    try {
        const prompt = `
Return only valid JSON with the keys priority, department, summary and autoResponse.

Complaint Details:
Name: ${payload.name || "N/A"}
Email: ${payload.email || "N/A"}
Title: ${payload.title || "N/A"}
Description: ${payload.description || "N/A"}
Category: ${payload.category || "N/A"}
Location: ${payload.location || "N/A"}
Status: ${payload.status || "Pending"}

Rules:
1. priority must be one of High, Medium or Low.
2. department should name the responsible department.
3. summary must be brief and clear.
4. autoResponse should sound formal and reassuring.
`;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: "You analyze public complaints and return strict JSON only."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                temperature: 0.2
            },
            {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const content = response.data?.choices?.[0]?.message?.content || "";
        const parsed = parseModelResponse(content);

        return {
            priority: parsed.priority || fallbackAnalysis.priority,
            department: parsed.department || fallbackAnalysis.department,
            summary: parsed.summary || fallbackAnalysis.summary,
            autoResponse: parsed.autoResponse || fallbackAnalysis.autoResponse,
            analysisSource: "OpenRouter AI"
        };
    } catch (error) {
        return fallbackAnalysis;
    }
};

module.exports = {
    analyzeComplaint,
    buildHeuristicAnalysis
};
