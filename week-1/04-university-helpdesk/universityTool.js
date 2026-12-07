import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { getUniversityInformation } from "./universityData.js";

export const universityTool = tool(
  async ({ topic }) => {
    console.log("Tool executed: get_university_information, topic =", topic);
    return JSON.stringify(getUniversityInformation(topic));
  },
  {
    name: "get_university_information",
    description:
      "Get official university information about one topic. Available topics: attendance, examination, fees, library, assignments, scholarship. Call once for each topic the student asks about.",
    schema: z.object({
      topic: z
        .string()
        .describe("One topic keyword, for example attendance, examination, fees, library, assignments or scholarship"),
    }),
  },
);
