import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "personal-assistant", // Unique app ID
  name: "Personal Assistant", // Descriptive name
  credentials: {
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
    },
  },
});
