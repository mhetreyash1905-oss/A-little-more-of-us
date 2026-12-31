import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { ok: false, error: "DISCORD_WEBHOOK_URL is not configured." },
      { status: 500 }
    );
  }

  let body: { choice?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const choice = body.choice;
  if (choice !== "yes" && choice !== "no") {
    return NextResponse.json(
      { ok: false, error: "Choice must be 'yes' or 'no'." },
      { status: 400 }
    );
  }

  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const isYes = choice === "yes";

  const payload = {
    username: "A Little More Us",
    embeds: [
      {
        title: isYes
          ? "Deepika clicked YES!! 💕"
          : "Deepika clicked No",
        description: isYes
          ? "She chose to give us another chance! 🎉"
          : "She chose not to continue right now. Wishing her peace and happiness.",
        color: isYes ? 0xd47287 : 0x8f7a80,
        footer: {
          text: `Responded on ${timestamp} IST`,
        },
        timestamp: new Date().toISOString(),
      },
    ],
  };

  try {
    const discordRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    if (!discordRes.ok) {
      const errText = await discordRes.text().catch(() => "");
      console.error(`Discord webhook failed: ${discordRes.status} ${errText}`);
      return NextResponse.json(
        { ok: false, error: `Discord returned ${discordRes.status}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, sentAt: timestamp });
  } catch (err) {
    console.error("Failed to reach Discord webhook:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to reach Discord webhook." },
      { status: 502 }
    );
  }
}
