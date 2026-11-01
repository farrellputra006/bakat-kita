
import { NextResponse } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import pool from "@/lib/db/connection";
import { registerSchema } from "@/lib/validations/auth";


export async function POST(request) {
  let input;

  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Data register tidak valid.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    input = parsed.data;

    // Pastikan password tidak melebihi 72 byte untuk bcrypt.
    if (Buffer.byteLength(input.password, "utf8") > 72) {
      return NextResponse.json(
        {
          success: false,
          message: "Password terlalu panjang.",
        },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { success: false, message: "Body request tidak valid." },
      { status: 400 }
    );
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const rawToken = randomBytes(32).toString("base64url");
  const tokenHash = createHash("sha256")
    .update(rawToken)
    .digest("hex");

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [existing] = await connection.execute(
      `SELECT id
       FROM users
       WHERE email = ?
       LIMIT 1
       FOR UPDATE`,
      [input.email]
    );

    if (existing.length > 0) {
      await connection.rollback();

      return NextResponse.json(
        {
          success: false,
          message: "Email tidak dapat digunakan untuk registrasi.",
        },
        { status: 409 }
      );
    }

    const [userResult] = await connection.execute(
      `INSERT INTO users
        (email, role, status, password_hash)
       VALUES (?, 'USER', 'UNVERIFIED', ?)`,
      [input.email, passwordHash]
    );

    const userId = userResult.insertId;

    await connection.execute(
      `INSERT INTO profiles (user_id, full_name)
       VALUES (?, ?)`,
      [userId, input.fullName]
    );

    await connection.execute(
      `INSERT INTO consents
        (document_type, document_version, user_id)
       VALUES
        ('TERMS', ?, ?),
        ('PRIVACY_POLICY', ?, ?)`,
      [
        process.env.TERMS_VERSION || "1.0",
        userId,
        process.env.PRIVACY_POLICY_VERSION || "1.0",
        userId,
      ]
    );

    await connection.execute(
      `INSERT INTO auth_tokens
        (token_hash, type, user_id, expires_at)
       VALUES (?, 'VERIFY_EMAIL', ?, DATE_ADD(UTC_TIMESTAMP(), INTERVAL 24 HOUR))`,
      [tokenHash, userId]
    );

    await connection.commit();

    // Token mentah sengaja tidak dikembalikan ke response.
    // Pengiriman email verifikasi akan diintegrasikan setelah provider email tersedia.
    return NextResponse.json(
      {
        success: true,
        message:
          "Registrasi berhasil dibuat. Akun menunggu verifikasi email.",
      },
      { status: 201 }
    );
  } catch (error) {
    await connection.rollback().catch(() => {});

    if (error.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        {
          success: false,
          message: "Email tidak dapat digunakan untuk registrasi.",
        },
        { status: 409 }
      );
    }

    console.error("Register failed:", error.message);

    return NextResponse.json(
      {
        success: false,
        message: "Registrasi gagal diproses.",
      },
      { status: 500 }
    );
  } finally {
    connection.release();
  }
}
