import axios from 'axios';
import React, { useState } from 'react'

const StudentEve = ({answers}) => {
    const [evaluation, setEvealuation] = useState("");
    const handleEvaluate = async () => {
        try {
            const prompt = `
                Evaluate the following candidates interview responce
                Give feedback in an professional interviwer type
                focus on
                Technical Skills
                communication
                problem solving skills
                confidance

                also provide
                summery
                strength
                weakness
                rating out of 5
                things to improve
                final result (Hire/Consider/Reject)

                Interview Data:
                ${answers.map((item, i) => `
                    Q${i + 1}: ${item.question}
                    A${i + 1}: ${item.answer}
                `).join("\n")}
            `
            const response = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "system", content: "You are an interview generator" },
                        { role: "user", content: prompt }
                    ],
                    temperature: 0.7,
                    max_tokens: 800
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
                    }
                }
            );

            const text = response.data.choices[0].message.content;
            setEvealuation(text);
        }catch(e) {
            console.log(e);
        }
    }
  return (
    <div>
        <button onClick={handleEvaluate}>Eve</button>
        {evaluation && 
            <div>
                <p>{evaluation}</p>
            </div>
        }
    </div>
  )
}

export default StudentEve