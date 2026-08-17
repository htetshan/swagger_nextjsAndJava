// app/api/users/route.js
import { NextResponse } from "next/server";

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: User စာရင်းအားလုံး ရယူမည်
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: Aung Aung
 */
export async function GET() {
  return NextResponse.json([
    { id: 1, name: "Aung Aung" },
    { id: 2, name: "Kyaw Kyaw" },
  ]);
}

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: User အသစ် ဖန်တီးမည်
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Su Su
 *     responses:
 *       201:
 *         description: Created
 */
export async function POST(request) {
  const body = await request.json();
  return NextResponse.json({ message: "Created", data: body }, { status: 201 });
}
