import { GoogleGenAI, Type, GenerateContentResponse, GenerateImagesResponse } from "@google/genai";
import { SkillLevel, Topic, Question } from '../types';
import { SKILL_LEVEL_CONFIG, TOPICS_CONFIG } from '../constants';
import { LANGUAGES } from "../i18n";

// Ensure this environment variable is set in your deployment environment.
const API_KEY = process.env.API_KEY;

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

if (!ai) {
  // This warning will appear in the developer console if the API key is missing.
  console.warn("MathWhiz Kids: API_KEY environment variable not set. The app will run in offline/fallback mode.");
}

const questionSchema = {
  type: Type.OBJECT,
  properties: {
    questionText: { type: Type.STRING, description: 'The math question for a child.' },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'An array of 3 or 4 possible answers, as strings.'
    },
    correctAnswer: { type: Type.STRING, description: 'The correct answer from the options array. It must be one of the strings from the options array.' },
    explanation: { type: Type.STRING, description: 'A simple, encouraging explanation for why the answer is correct, aimed at a child.' },
    imagePrompt: { type: Type.STRING, description: 'A simple, SFW, descriptive prompt for an image generation model to create a visual for the question, e.g., "A cute cartoon drawing of 3 red apples on a table".' }
  },
  required: ['questionText', 'options', 'correctAnswer', 'explanation', 'imagePrompt']
};

const FALLBACK_QUESTION: Question = {
  questionText: "If you have 2 apples and you get 2 more, how many apples do you have?",
  options: ["2", "3", "4", "5"],
  correctAnswer: "4",
  explanation: "You start with 2, and adding 2 more gives you 4 apples in total! Great job counting!",
  imagePrompt: "A cute cartoon drawing of 4 red apples."
};

export const generateQuestion = async (skillLevel: SkillLevel, topic: Topic, language: keyof typeof LANGUAGES, previousQuestions: string[] = []): Promise<Question> => {
  if (!ai) {
    console.error("Cannot generate question: API service not initialized. Using fallback.");
    // To provide some variety even in fallback mode, we can slightly alter the question.
    const randomNumber = Math.floor(Math.random() * 5) + 1;
    const anotherRandomNumber = Math.floor(Math.random() * 5) + 1;
    const sum = randomNumber + anotherRandomNumber;
    return {
        ...FALLBACK_QUESTION,
        questionText: `If you have ${randomNumber} apples and you get ${anotherRandomNumber} more, how many apples do you have?`,
        options: [sum.toString(), (sum + 1).toString(), (sum - 1).toString(), (sum + 2).toString()].sort(() => Math.random() - 0.5),
        correctAnswer: sum.toString(),
    };
  }
  
  try {
    const levelConfig = SKILL_LEVEL_CONFIG[skillLevel];
    const topicConfig = TOPICS_CONFIG[topic];
    const languageName = LANGUAGES[language] || 'English';

    const systemInstruction = `${levelConfig.promptSystemInstruction} All text output (questionText, options, correctAnswer, explanation) must be in ${languageName}.`;

    // Enhance prompt for more variety
    let userPrompt = `Please generate a question for me. ${topicConfig.prompt}`;
    const themes = ['animals', 'toys', 'fruits', 'space', 'superheroes', 'nature', 'sports', 'food', 'dinosaurs'];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    userPrompt += ` The question should be about ${randomTheme}. Make it creative.`;

    // Ask the model to avoid repeating recent questions.
    if (previousQuestions.length > 0) {
      const questionsToAvoid = previousQuestions.slice(-3).join('; '); // Use last 3 questions
      userPrompt += ` Please make it different from these recent questions: "${questionsToAvoid}".`;
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userPrompt,
        config: {
            systemInstruction: systemInstruction,
            responseMimeType: "application/json",
            responseSchema: questionSchema,
        },
    });
    
    const jsonText = response.text.trim();
    const parsedQuestion: Question = JSON.parse(jsonText);

    // Sanitize and validate the question data to prevent logic errors.
    const sanitizedCorrectAnswer = parsedQuestion.correctAnswer.trim();
    const sanitizedOptions = parsedQuestion.options.map(opt => opt.trim());

    const finalQuestion: Question = {
        ...parsedQuestion,
        correctAnswer: sanitizedCorrectAnswer,
        options: sanitizedOptions,
    };


    // Validate that the question is well-formed and solvable.
    if (
      !finalQuestion.questionText ||
      !finalQuestion.options ||
      !Array.isArray(finalQuestion.options) ||
      !finalQuestion.correctAnswer ||
      !finalQuestion.options.includes(finalQuestion.correctAnswer)
    ) {
      console.error("Inconsistent or malformed question received from API, using fallback.", finalQuestion);
      throw new Error("Inconsistent data: Correct answer not found in options.");
    }
    
    return finalQuestion;

  } catch (error) {
    console.error("Error generating question from Gemini API:", error);
    // Return a fallback question that is guaranteed to be valid.
    return FALLBACK_QUESTION;
  }
};

const retryWithBackoff = async <T>(fn: () => Promise<T>, retries = 3, delay = 500): Promise<T> => {
    let lastError: Error = new Error('Retry mechanism failed after multiple attempts.');
    for (let i = 0; i < retries; i++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error as Error;
            console.log(`API call attempt ${i + 1} of ${retries} failed. Retrying in ${delay * Math.pow(2, i)}ms...`);
            if (i < retries - 1) {
                await new Promise(res => setTimeout(res, delay * Math.pow(2, i)));
            }
        }
    }
    throw lastError;
};

export const generateImage = async (prompt: string): Promise<string | null> => {
    if (!ai) {
      console.error("Cannot generate image: API service not initialized.");
      return null;
    }
    if(!prompt) return null;

    // To manage API quota and avoid "RESOURCE_EXHAUSTED" errors,
    // we will only attempt to generate an image for a portion of the questions.
    // This reduces the number of API calls significantly.
    if (Math.random() > 0.1) { // 90% chance to skip image generation to conserve quota.
        console.log("Skipping image generation to conserve API quota.");
        return null;
    }
    
    try {
        const response = await retryWithBackoff<GenerateImagesResponse>(() => ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: `${prompt}, simple, cartoon style, for kids, colorful, on a white background`,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '1:1', // Changed for stability
            },
        }));

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        return null;
    } catch(error) {
        console.error("Error generating image from API after retries:", error);
        return null;
    }
};