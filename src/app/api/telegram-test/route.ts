import { NextResponse } from 'next/server';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

export async function GET() {
  if (!TELEGRAM_BOT_TOKEN) {
    return NextResponse.json(
      { error: 'TELEGRAM_BOT_TOKEN is not set' },
      { status: 503 }
    );
  }

  try {
    // Get bot info
    const botInfoResponse = await fetch(
      `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`
    );

    const botInfo = await botInfoResponse.json();

    return NextResponse.json({
      ok: botInfo.ok,
      username: botInfo.result?.username,
      message: 'Bot info retrieved successfully.',
      instructions: [
        '1. Start a chat with your bot on Telegram',
        '2. Send any message to your bot',
        '3. Call getUpdates with your bot token and read the "chat":{"id": NUMBER} value',
        '4. Set that number as your TELEGRAM_CHAT_ID environment variable'
      ]
    });
  } catch (error) {
    console.error('Error getting bot info:', error);
    return NextResponse.json(
      { error: 'Failed to get bot info' },
      { status: 500 }
    );
  }
}
