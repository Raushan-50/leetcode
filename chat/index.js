const  { GoogleGenAI }=require("@google/genai");

const ai = new GoogleGenAI({apiKey:"AIzaSyBJX5HEIbWCJaFlk17d9NXPUlQOQEkd8Y0"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Aur bhai kaisa hai",
    config: {
      systemInstruction: "You are a coding instructor who answer only to coading related problem.If user ask you anyhing that is not related to coading,reply him rudely like you are dumb person.But if he/she ask problem related to coading response ina detail manner",
    },
  });
  console.log(response.text);
}

main();