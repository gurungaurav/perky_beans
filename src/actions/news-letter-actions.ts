"use server";
import { parseJsonData, writeJsonData } from "@/lib/jsonParser";

export async function subscribeToNewsletter(email: string) {
  const newsletterData = parseJsonData("newsletter.json");
  console.log("Newsletter Data:", newsletterData);

  const existingEmail = newsletterData.subscribers.find(
    (subscriber: { email: string }) => subscriber.email === email
  );
  if (existingEmail) {
    return { message: "Email already subscribed.", success: false };
  }
  newsletterData.subscribers.push({ email });
  writeJsonData("newsletter.json", newsletterData);

  return { message: "Subscription successful.", success: true };
}
