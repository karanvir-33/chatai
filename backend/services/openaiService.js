const axios = require('axios');
const {ExpressError} = require('../utils/ExpressError');

const getOpenAPIResponse = (message) => {
    const requestBody = {
        model: "gpt-6-luna",
        messages: [
            {
                role: "user",
                content: message
            }
        ]
    };

    const requestConfig = {
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        }
    };

    return axios
        .post("https://api.openai.com/v1/chat/completions", requestBody, requestConfig)
        .then((openaiRes) => {
            return openaiRes.data.choices[0].message.content;
        })
        .catch((err) => {
            const status = err.response?.status || 502;
            const details = err.response?.data?.message || "OpenAI request failed";
            throw new ExpressError(status, details);
        });
}

module.exports = { getOpenAPIResponse };
