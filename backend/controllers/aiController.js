const axios = require("axios");
const Candidate = require("../models/Candidate");

exports.aiShortlist = async (req, res) => {

    try {

        const { requiredSkills, minExperience } = req.body;

        const candidates = await Candidate.find();

        const prompt = `
Job requires:
Skills: ${requiredSkills.join(", ")}
Minimum Experience: ${minExperience} years

Candidates:
${candidates.map((c, i) =>
`${i + 1}. ${c.name}
Skills: ${c.skills.join(", ")}
Experience: ${c.experience} years
Bio: ${c.bio}`
).join("\n\n")}

Rank candidates and explain why they are suitable.
`;

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "openai/gpt-5.2",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};