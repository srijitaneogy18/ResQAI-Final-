import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyD5bXaf7TR_KwX74jWKBXT0bvMLIQX4hZI");

export async function analyzeDisaster(report) {
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });

  const prompt = `
  Analyze this disaster report:
  
  ${report}

  Give:
  1. Severity level
  2. Emergency actions
  3. Rescue priority
  4. Short summary
  `;

  const result = await model.generateContent(prompt);

  return result.response.text();
}