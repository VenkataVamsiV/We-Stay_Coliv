import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { visitors } from "../../db/schema.js";

export default async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      null;

    const [record] = await db
      .insert(visitors)
      .values({
        name: body.name ?? null,
        email: body.email ?? null,
        phone: body.phone ?? null,
        message: body.message ?? null,
        pageUrl: body.pageUrl ?? null,
        userAgent: req.headers.get("user-agent") ?? null,
        ipAddress: ip,
        source: body.source ?? "page_view",
      })
      .returning();

    return Response.json({ success: true, id: record.id }, { headers: corsHeaders });
  } catch (err) {
    console.error("Error saving visitor:", err);
    return Response.json(
      { success: false, error: "Failed to save visitor" },
      { status: 500, headers: corsHeaders }
    );
  }
};

export const config: Config = {
  path: "/api/track-visitor",
};
