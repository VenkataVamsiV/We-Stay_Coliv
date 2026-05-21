import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { visitors } from "../../db/schema.js";
import { desc } from "drizzle-orm";

export default async (req: Request) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }

  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "100"), 500);
    const offset = parseInt(url.searchParams.get("offset") ?? "0");

    const records = await db
      .select()
      .from(visitors)
      .orderBy(desc(visitors.visitedAt))
      .limit(limit)
      .offset(offset);

    return Response.json({ success: true, data: records, count: records.length }, { headers: corsHeaders });
  } catch (err) {
    console.error("Error fetching visitors:", err);
    return Response.json(
      { success: false, error: "Failed to fetch visitors" },
      { status: 500, headers: corsHeaders }
    );
  }
};

export const config: Config = {
  path: "/api/visitors",
};
