import { NextResponse } from "next/server";
import { getActiveUserById } from "@/lib/auth/user";
import { requireUser } from "@/lib/auth/require-user";
import pool from "@/lib/db/connection";

export async function GET() {
  const auth = await requireUser();

  if (!auth.user) {
    return NextResponse.json(auth.error, { status: auth.status });
  }

  try {
    const user = await getActiveUserById(auth.user.userId);
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Sesi tidak lagi terkait dengan akun aktif." },
        { status: 401 }
      );
    }

    const [activeAttempts] = await pool.execute(
      `SELECT id, status, started_at
       FROM discovery_attempts
       WHERE user_id = ? AND status = 'IN_PROGRESS'
       ORDER BY started_at DESC, id DESC
       LIMIT 1`,
      [user.id]
    );

    const [completedAttempts] = await pool.execute(
      `SELECT id, status, started_at, completed_at,
              score_r, score_i, score_a, score_s, score_e, score_c
       FROM discovery_attempts
       WHERE user_id = ? AND status = 'COMPLETED'
       ORDER BY completed_at DESC, id DESC
       LIMIT 1`,
      [user.id]
    );

    let latestCompleted = null;
    if (completedAttempts.length > 0) {
      const attempt = completedAttempts[0];
      const [recommendations] = await pool.execute(
        `SELECT dr.rank_no AS recommendationRank,
                dr.career_path_id AS careerPathId,
                dr.profile_version AS profileVersion,
                dr.correlation,
                dr.match_percent AS matchPercent,
                cp.slug,
                cp.name AS careerPathName,
                cp.is_active AS careerPathActive
         FROM discovery_recommendations dr
         JOIN career_paths cp ON cp.id = dr.career_path_id
         WHERE dr.attempt_id = ?
         ORDER BY dr.rank_no ASC`,
        [attempt.id]
      );

      latestCompleted = {
        id: String(attempt.id),
        startedAt: attempt.started_at,
        completedAt: attempt.completed_at,
        scores: {
          R: Number(attempt.score_r),
          I: Number(attempt.score_i),
          A: Number(attempt.score_a),
          S: Number(attempt.score_s),
          E: Number(attempt.score_e),
          C: Number(attempt.score_c),
        },
        recommendations: recommendations.map((recommendation) => ({
          ...recommendation,
          careerPathId: String(recommendation.careerPathId),
          recommendationRank: Number(recommendation.recommendationRank),
          profileVersion: Number(recommendation.profileVersion),
          correlation: Number(recommendation.correlation),
          matchPercent: Number(recommendation.matchPercent),
          careerPathActive: Boolean(recommendation.careerPathActive),
        })),
      };
    }

    return NextResponse.json({
      success: true,
      data: {
        userKey: String(user.id),
        activeAttempt: activeAttempts[0]
          ? {
              id: String(activeAttempts[0].id),
              status: activeAttempts[0].status,
              startedAt: activeAttempts[0].started_at,
            }
          : null,
        latestCompleted,
      },
    });
  } catch (error) {
    console.error("Failed to load participant dashboard:", error.message);
    return NextResponse.json(
      { success: false, message: "Ringkasan dashboard gagal dimuat." },
      { status: 500 }
    );
  }
}
