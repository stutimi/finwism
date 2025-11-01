import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { description, amount } = await request.json();

    // TODO: Implement AI categorization with fallback logic
    // 1. Try OpenAI GPT-4
    // 2. Fallback to Google Gemini
    // 3. Fallback to Anthropic Claude

    // Placeholder response
    const category = "Uncategorized";
    const confidence = 0.5;

    return NextResponse.json({ category, confidence });
  } catch (error) {
    console.error("Error categorizing transaction:", error);
    return NextResponse.json(
      { error: "Failed to categorize transaction" },
      { status: 500 }
    );
  }
}
