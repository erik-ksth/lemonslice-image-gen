import { fal } from "@fal-ai/client";
import { NextRequest, NextResponse } from "next/server";

fal.config({
  credentials: process.env.FAL_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    if (!process.env.FAL_KEY) {
      return NextResponse.json(
        { error: "FAL_KEY environment variable is not set" },
        { status: 500 }
      );
    }

    const result = await fal.subscribe(
      "fal-ai/flux-pro/kontext/max/text-to-image",
      {
        input: {
          prompt: prompt,
          // image_size: "portrait_4_3",
          aspect_ratio: "9:21",
          num_images: 4,
        },
        logs: true,
        onQueueUpdate: (update) => {
          if (update.status === "IN_PROGRESS") {
            console.log("Generation in progress...");
            update.logs?.map((log) => log.message).forEach(console.log);
          }
        },
      }
    );

    return NextResponse.json({
      success: true,
      data: result.data,
      requestId: result.requestId,
    });
  } catch (error) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: "Failed to generate image" },
      { status: 500 }
    );
  }
}
