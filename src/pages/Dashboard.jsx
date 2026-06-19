import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentEve from './StudentEve';

const Dashboard = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        education: "",
        skills: "",
        experiance: "",
        interviewType: "",
    });

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [finished, setFinished] = useState(false);

    const changeInput = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const genratePrompt = async (e) => {
        e.preventDefault();
        const { name, education, skills, experiance, interviewType } = formData;
        const genratePrompt = `Genrate 10 coding + theory interview questions for below candidate
        Name: ${name}
        Education: ${education}
        Skills: ${skills}
        experiace: ${experiance}
        Target Company Type: ${interviewType}
        Only give me numeric list of 10 questions and add candidate name in between some questions.
        `

        try {
            setLoading(true);

            const response = await axios.post(
                "https://api.groq.com/openai/v1/chat/completions",
                {
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "system", content: "You are an interview generator" },
                        { role: "user", content: genratePrompt }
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
            const fq = text.split("\n").filter(q => q.trim() !== "");
            const que = fq.map(q => ({
                question: q,
                answer: ""
            }));

            setQuestions(que);
            setAnswers(que);
            setCurrentIndex(0);
            setFinished(false);

        } catch (error) {
            console.log(error);
        }finally {
            setLoading(false);
        }
    }

    const handleAnswerChange = (e) => {
        const updatedAnswer = [...answers];
        updatedAnswer[currentIndex].answer = e.target.value;
        setAnswers(updatedAnswer);
    }

    const handleNext = () => {
        if(currentIndex < questions.length - 1){
            setCurrentIndex(currentIndex + 1);
        }else {
            setFinished(true);
        }
    }

    return (
        <div>
            <form onSubmit={genratePrompt}>
                <input type='text' name='name' onChange={changeInput} />
                <input type='text' name='education' onChange={changeInput} />
                <input type='text' name='skills' onChange={changeInput} />
                <input type='text' name='experiance' onChange={changeInput} />
                <input type='text' name='interviewType' onChange={changeInput} />

                <button type='submit'>Genrate</button>
            </form>

            {questions.length > 0 && !finished && (
                <div>
                    <h3>Question {currentIndex + 1} of {questions.length}</h3>
                    <p>{questions[currentIndex].question}</p>

                    <textarea
                        placeholder='Enter answer'
                        value={answers[currentIndex].answer}
                        onChange={handleAnswerChange}
                    />

                    <br />

                    <button onClick={handleNext}>Next</button>
                </div>
            )}

            {finished === true && <StudentEve answers = {answers}/>}
        </div>
    )
}

export default Dashboard