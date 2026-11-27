import { NextResponse } from "next/server";
import { ensureSchema, getSql, seedBlogPostsIfEmpty } from "@/lib/db";

export async function GET() {
  try {
    await ensureSchema();
    await seedBlogPostsIfEmpty();
    const sql = getSql();
    const rows = await sql`
      SELECT
        NOW() AS now,
        current_database() AS database,
        (SELECT COUNT(*)::int FROM contact_leads) AS leads,
        (SELECT COUNT(*)::int FROM blog_posts) AS posts
    `;
    return NextResponse.json({
      ok: true,
      neon: rows[0],
      branch: process.env.NEON_BRANCH ?? null,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
