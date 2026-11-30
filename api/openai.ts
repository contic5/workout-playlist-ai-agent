/// <reference types="node" />

import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";

const client = new OpenAI({
  apiKey: globalThis.process.env.OPENAI_API_KEY,
});

export default async function handler(req: any, res: any) 
{
    if (req.method !== "POST") 
    {
        return res.status(405).json({
        error: "Method not allowed",
        });
    }

    try 
    {
        const prompt=req.body.prompt;
        const zod_text_format=req.body.prompt;

        if (!prompt) {
        return res.status(400).json({
            error: "Missing prompt",
        });
        }

        const response =await client.responses.parse({
        model: "gpt-5-mini",
        input: prompt,
        text: {
            format: zodTextFormat(zod_text_format, "current_format"),
        },
        });

        res.status(200).json({
        response: response.output_text,
        });
    } 
    catch (error) 
    {
        console.error(error);

        res.status(500).json({
        error: "Failed to contact OpenAI",
        });
    }
}