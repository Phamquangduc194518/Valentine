
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateRomanticNote = async (context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Viết một đoạn tin nhắn Valentine lãng mạn, tinh tế và NGẮN GỌN (tối đa 3-4 câu ngắn) dành cho một cô gái sau buổi hẹn đầu tiên. 
      Bối cảnh: Không gặp được nhau, gửi quà bí mật. 
      Văn phong: Chân thành, ấm áp. 
      Yêu cầu quan trọng: Tin nhắn phải súc tích để đọc hết trong 10 giây. Không thêm lời dẫn.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text.trim() || "Dù mới chỉ một lần gặp gỡ, nhưng Valentine này anh muốn dành trọn sự quan tâm tới em. Anh có một bất ngờ nhỏ gửi tặng em, hy vọng nó mang lại niềm vui cho ngày hôm nay.";
  } catch (error) {
    return "Dù mới bắt đầu, nhưng buổi hẹn đầu đã để lại ấn tượng thật đẹp. Valentine này không ở cạnh em, anh gửi chút ngọt ngào này thay lời chúc nhé!";
  }
};
