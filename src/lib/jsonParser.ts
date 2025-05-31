import fs from "fs";
import path from "path";

export function parseJsonData(json: string) {
  const filePath = path.join(process.cwd(), "docs", json);
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}

export async function writeJsonData(json: string, data: unknown) {
  const filePath = path.join(process.cwd(), "docs", json);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
