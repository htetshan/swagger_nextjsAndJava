import fs from "fs";
import path from "path";
import YAML from "yaml";
import SwaggerRenderer from "@/components/SwaggerRenderer";

export default async function ApiDocPage() {
  // public/swagger.yaml သို့ လမ်းကြောင်း ပြောင်းလိုက်ပါ
  const filePath = path.join(process.cwd(), "public", "swagger.yaml");
  const fileContents = fs.readFileSync(filePath, "utf8");
  const spec = YAML.parse(fileContents);

  return (
    <main>
      <SwaggerRenderer spec={spec} />
    </main>
  );
}
