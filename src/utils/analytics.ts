/* Analytics utilities */

import { Configuration, OpenAIApi } from 'openai';

const openai = new OpenAIApi(new Configuration({ apiKey: process.env.OPENAI_API_KEY }));

/**
 * Analyzes data using a specified AI model.
 * @param data - The data to analyze.
 * @param model - The AI model to use.
 * @returns - A promise that resolves with the analysis results.
 */
export async function analyzeData(data: any, model: string = 'gpt-3.5-turbo'): Promise<any> {
  try {
    const response = await openai.createCompletion({
      model,
      prompt: data,
      max_tokens: 150
    });
    return response.data.choices[0].text;
  } catch (error) {
    console.error('Error analyzing data:', error);
    throw error;
  }
}
