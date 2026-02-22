import { GoogleGenAI, Type } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string;
const ai = new GoogleGenAI({ apiKey });

// Using gemini-1.5-flash: fast, cost-effective, and supports vision/multimodal
const MODEL = "gemini-2.0-flash";

const categories = ["Food", "Transport", "Shopping", "Utilities", "Other"];

export async function getCategoryFromDescription(description: string): Promise<string> {
  const prompt = `Based on the following expense description, categorize it into one of: ${categories.join(", ")}. Description: "${description}". Respond with only the category name.`;
  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    const category = response.text?.trim();
    return category && categories.includes(category) ? category : "Other";
  } catch (error) {
    console.error("Error getting category:", error);
    return "Other";
  }
}

export async function parseExpenseFromNaturalLanguage(
  input: string
): Promise<{ amount: string; description: string } | null> {
  const prompt = `Parse the following text and extract the expense amount and description. Today is ${new Date().toDateString()}. Text: "${input}"`;
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            amount: { type: Type.STRING, description: "The amount without currency symbols." },
            description: { type: Type.STRING, description: "A brief description of the expense." },
          },
        },
      },
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error parsing expense:", error);
    return null;
  }
}

export async function getSpendingPrediction(
  expenses: { amount: number; category: string; date: string }[]
): Promise<string | null> {
  const prompt = `Based on the following expense data from the past month, predict the total spending for the next month. Respond with a single number only, no currency symbols or text. Expense data: ${JSON.stringify(expenses)}`;
  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    return response.text?.trim() || null;
  } catch (error) {
    console.error("Error getting prediction:", error);
    return null;
  }
}

export async function parseExpenseFromBankAlert(
  alert: string
): Promise<{ amount: string; description: string } | null> {
  const prompt = `You are an expert at parsing bank transaction alerts from SMS and WhatsApp. Extract the expense amount and a short description (merchant name or transaction type) from the following alert. Alert: "${alert}"`;
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            amount: { type: Type.STRING, description: "Transaction amount without currency symbols." },
            description: { type: Type.STRING, description: "Short description of the transaction." },
          },
        },
      },
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error parsing bank alert:", error);
    return null;
  }
}

export async function analyzeSpending(
  expenses: { amount: number; category: string; date: string }[]
): Promise<string | null> {
  const prompt = `You are a financial analyst. Analyze the following spending data from the past week and provide a concise, plain-English explanation for why the user might have overspent. Focus on top spending categories and unusual spikes. Be helpful and non-judgmental. Expenses: ${JSON.stringify(expenses)}`;
  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    return response.text?.trim() || null;
  } catch (error) {
    console.error("Error analyzing spending:", error);
    return null;
  }
}

export async function detectSubscriptions(
  expenses: { amount: number; description: string; date: string }[]
): Promise<{ name: string; amount: number; last_payment: string }[] | null> {
  const prompt = `Analyze the following list of transactions and identify potential subscriptions. A subscription has a similar description and amount at regular intervals (monthly, yearly). Transactions: ${JSON.stringify(expenses)}`;
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Name of the subscription service." },
              amount: { type: Type.NUMBER, description: "Recurring monthly amount." },
              last_payment: { type: Type.STRING, description: "Date of last payment (YYYY-MM-DD)." },
            },
          },
        },
      },
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error detecting subscriptions:", error);
    return null;
  }
}

export async function getSpendingDoppelganger(
  expenses: { amount: number; category: string; date: string }[]
): Promise<string | null> {
  const prompt = `You are a creative writer who creates financial personas. Analyze the following spending data and create a fun "spending doppelganger" persona. Example: "You spend like a 28-year-old in Bangalore earning ₹70K/month who loves restaurants and cabs." Keep it to 2 sentences max. Expenses: ${JSON.stringify(expenses)}`;
  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    return response.text?.trim() || null;
  } catch (error) {
    console.error("Error getting doppelganger:", error);
    return null;
  }
}

export async function detectSharedExpense(description: string): Promise<boolean> {
  const prompt = `Determine if the following expense description is likely a shared expense (meal with friends, group trip, shared bill). Respond with only "true" or "false". Description: "${description}"`;
  try {
    const response = await ai.models.generateContent({ model: MODEL, contents: prompt });
    return response.text?.trim().toLowerCase() === "true";
  } catch (error) {
    console.error("Error detecting shared expense:", error);
    return false;
  }
}

export async function parseReceipt(image: {
  inlineData: { data: string; mimeType: string };
}): Promise<{ amount: string; description: string } | null> {
  const prompt =
    "You are an expert at reading receipts. Extract the total amount and the merchant name from this receipt image.";
  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: { parts: [image, { text: prompt }] } as any,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            amount: { type: Type.STRING, description: "Total amount without currency symbols." },
            description: { type: Type.STRING, description: "Merchant name." },
          },
        },
      },
    });
    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error parsing receipt:", error);
    return null;
  }
}
