import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    // Get user email from request headers (set by auth middleware)
    const userEmail = request.headers.get("x-user-email");

    if (!userEmail) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Generate session ID if not provided
    const currentSessionId =
      sessionId || `${process.env.LYZR_AGENT_ID}-${Date.now()}`;

    const response = await fetch(process.env.LYZR_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.LYZR_API_KEY!,
      },
      body: JSON.stringify({
        user_id: userEmail,
        agent_id: process.env.LYZR_AGENT_ID,
        session_id: currentSessionId,
        message: message,
      }),
    });

    if (!response.ok) {
      throw new Error(`Lyzr API error: ${response.status}`);
    }

    const data = await response.json();

    // Parse the response - the Lyzr agent returns structured JSON
    let parsedData = null;
    let messageText = "";

    try {
      // If the response contains structured data, parse it
      if (typeof data.response === "string") {
        // Try to parse JSON from the response string
        const jsonMatch = data.response.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          // Check if it has nested data structure
          if (parsed.data) {
            parsedData = parsed.data;
            messageText =
              parsed.message || parsed.data.message || "Here's your analysis";
          } else {
            parsedData = parsed;
            messageText = parsed.message || "Here's your analysis";
          }
        }
      } else if (data.response && typeof data.response === "object") {
        // Handle object response
        if (data.response.data) {
          parsedData = data.response.data;
          messageText =
            data.response.message ||
            data.response.data.message ||
            "Here's your analysis";
        } else {
          parsedData = data.response;
          messageText = data.response.message || "Here's your analysis";
        }
      }

      // Fallback to original message if no structured data
      if (!messageText) {
        messageText = data.response || data.message || "No response from agent";
      }

      // Clean up the message text for better formatting
      messageText = messageText
        .replace(/(\d+)\.\s+/g, "\n$1. ") // Add line breaks before numbered items
        .replace(/-\s+/g, "\n- ") // Add line breaks before bullet points
        .replace(/([.!?])\s+(\d+\.|\w+:)/g, "$1\n\n$2") // Add paragraph breaks
        .trim();
    } catch (parseError) {
      console.log("Could not parse structured data:", parseError);
      messageText = data.response || data.message || "No response from agent";
    }

    return NextResponse.json({
      message: messageText,
      sessionId: currentSessionId,
      data: parsedData,
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process chat message" },
      { status: 500 }
    );
  }
}
