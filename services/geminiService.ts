import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const modelName = 'gemini-2.5-flash';

export const improveText = async (text: string, context: string): Promise<string> => {
  if (!text) return "";
  
  try {
    const prompt = `
      You are an expert resume writer. Improve the following resume section text. 
      Make it more professional, use strong action verbs, and quantify achievements where possible.
      Keep the length similar but maximize impact.
      
      Context & Goals: ${context}
      Original Text: "${text}"
      
      Return only the improved text, no explanations.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });

    return response.text?.trim() || text;
  } catch (error) {
    console.error("Error improving text:", error);
    return text;
  }
};

export const generateSummary = async (resumeData: any): Promise<string> => {
  try {
    const prompt = `
      Write a compelling professional summary (3-4 sentences) for a resume.
      
      Candidate Data:
      ${JSON.stringify(resumeData, null, 2)}
      
      Target Role: ${resumeData.targetRole || 'Not specified'}
      Keywords/Focus: ${resumeData.industryKeywords || 'General Professional'}
      
      Focus on key skills, years of experience, and major achievements tailored to the target role.
      Return only the summary text.
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });

    return response.text?.trim() || "";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "";
  }
};

export const analyzeResume = async (resumeText: string, jobDescription: string): Promise<AnalysisResult> => {
  try {
    const prompt = `
      You are an expert Resume Analyst specializing in Applicant Tracking Systems (ATS) and professional resume optimization. Your task is to analyze a candidate's existing resume content against a specific job description. Your output MUST be a single, valid JSON object that strictly adheres to the requested schema.

      --- JOB DESCRIPTION ---
      ${jobDescription}

      --- CANDIDATE RESUME CONTENT ---
      ${resumeText}

      --- TASK INSTRUCTIONS ---
      1. **Calculate Match Score:** Assess the candidate's content alignment with the JD's core skills and responsibilities. Score must be an integer (0-100).
      2. **Identify Key Match Terms:** Extract the top 5 most critical keywords from the JD that are explicitly present in the resume.
      3. **Identify Gaps/Missing Terms:** Extract the top 3 most critical keywords/requirements from the JD that are missing or under-emphasized in the resume.
      4. **Provide High-Impact Suggestions:** Give 2-3 specific, high-impact action items (using the STAR or XYZ method) that the candidate should implement to raise the score, referencing the missing terms.

      --- JSON OUTPUT SCHEMA ---
      Return JSON matching this TypeScript interface:
      {
        match_score: number;
        analysis_summary: string;
        keyword_analysis: {
          matched_terms: string[];
          missing_terms: string[];
        };
        improvement_suggestions: Array<{
          section: string;
          suggestion: string;
        }>;
      }
    `;

    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            match_score: { type: Type.INTEGER },
            analysis_summary: { type: Type.STRING },
            keyword_analysis: {
              type: Type.OBJECT,
              properties: {
                matched_terms: { type: Type.ARRAY, items: { type: Type.STRING } },
                missing_terms: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["matched_terms", "missing_terms"]
            },
            improvement_suggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  section: { type: Type.STRING },
                  suggestion: { type: Type.STRING }
                },
                required: ["section", "suggestion"]
              }
            }
          },
          required: ["match_score", "analysis_summary", "keyword_analysis", "improvement_suggestions"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return {
      match_score: 0,
      analysis_summary: "Error analyzing resume. Please try again.",
      keyword_analysis: {
        matched_terms: [],
        missing_terms: []
      },
      improvement_suggestions: [
        { section: "System", suggestion: "Please try again later." }
      ]
    };
  }
};