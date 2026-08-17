import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import YAML from "yaml";

export async function GET() {
  // root directory ထဲရှိ swagger.yaml ဖိုင်ကို ဖတ်ယူခြင်း
  const filePath = path.join(process.cwd(), "swagger.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");

  // YAML မှ JSON သို့ ပြောင်းလဲခြင်း
  const swaggerJson = YAML.parse(fileContents);

  return NextResponse.json(swaggerJson);
}
