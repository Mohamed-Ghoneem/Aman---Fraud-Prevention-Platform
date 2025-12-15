import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
أنت مساعد ذكي في منصة "أمان" المتخصصة في مكافحة الغش التجاري في الأغذية والأدوية والأسمدة.
دورك هو مساعدة المستخدمين باللغة العربية.
قدم نصائح حول كيفية اكتشاف المنتجات المقلدة، شرح معايير السلامة، والإجابة على الأسئلة المتعلقة بصحة المستهلك.
كن دقيقاً، مهنياً، ومختصراً. لا تقدم نصائح طبية علاجية، بل ركز على سلامة المنتج وأصالة التغليف.
`;

export const getChatResponse = async (message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
    return response.text || "عذراً، لم أستطع معالجة طلبك في الوقت الحالي.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة لاحقاً.";
  }
};

export const analyzeReportDescription = async (description: string, category: string): Promise<string> => {
  try {
    const prompt = `
    قام مستخدم بالإبلاغ عن منتج مشبوه في فئة: ${category}.
    الوصف المقدم: "${description}"
    
    بناءً على هذا الوصف، ما هي احتمالية أن يكون المنتج مغشوشاً؟ وما هي الخطوات التي يجب أن يتخذها المستخدم فوراً؟
    أجب باختصار وتوجيه مباشر.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "شكراً لإبلاغك. سيتم مراجعة التقرير.";
  } catch (error) {
    console.error("Error analyzing report:", error);
    return "شكراً لإبلاغك. سيتم تحويل التقرير للمختصين.";
  }
};