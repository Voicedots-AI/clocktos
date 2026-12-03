export const enquiryInbox = "mohasina@voicedots.ai";
// Awaiting the number for the site-wide WhatsApp control.
export const floatingWhatsappNumber: string = "";
export const whatsappNumber = "+91 99625 90209";
export const whatsappEnquiryHref = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Clocktos, I'd like to enquire about your education ERP.")}`;

const fields = [
  ["institution", "Institution name"], ["website", "Website URL"], ["type", "Institution type"],
  ["country", "Country"], ["state", "State"], ["city", "City"], ["campuses", "Number of campuses"],
  ["students", "Approximate student strength"], ["name", "Contact name"], ["designation", "Designation"],
  ["email", "Business email"], ["telephone", "Telephone"], ["window", "Preferred meeting window"], ["message", "Message"],
] as const;

// Public frontend key; recipient routing is configured in Web3Forms, not visitor input.
export const web3forms = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "d98f2997-c371-4e22-913c-92e3261101ce",
  recipient: "mohasina@voicedots.io",
  timeoutMs: 20000,
} as const;
export type EnquiryForm = "Contact enquiry" | "Demo request";

export function enquiryPayload(data: FormData, form: EnquiryForm) {
  const values = Object.fromEntries(fields.map(([key]) => [key, String(data.get(key) || "").trim()]));
  if (!values.institution || !values.name) throw new Error("Please complete the required institution and contact name fields.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) throw new Error("Please enter a valid business email address.");
  if (data.get("acknowledgement") !== "on") throw new Error("Please confirm the data-use acknowledgement.");
  const interests = data.getAll("interests").map(String).join(", ");
  return {
    ...values, interests, acknowledgement: "Confirmed", botcheck: data.has("botcheck"),
    access_key: web3forms.accessKey, subject: `Clocktos website — ${form}`,
    from_name: "Clocktos website", replyto: values.email, form_name: form,
    message: `${fields.map(([key, label]) => `${label}: ${values[key] || "Not provided"}`).join("\n")}\nPriority interests: ${interests || "Not provided"}\nData-use acknowledgement: Confirmed`,
  };
}

export async function submitEnquiry(data: FormData, form: EnquiryForm, fetcher: typeof fetch = fetch, timeoutMs: number = web3forms.timeoutMs) {
  const payload = enquiryPayload(data, form);
  if (payload.botcheck) throw new Error("Your enquiry was not accepted. Please reload the page and try again.");
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const request = async () => {
      const response = await fetcher(web3forms.endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload), signal: controller.signal,
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) throw new Error("Your enquiry was not accepted. Please try again shortly or use our email or WhatsApp link.");
    };
    await Promise.race([request(), new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error("The request timed out. We could not confirm receipt. Your details are still here; please retry or contact us directly."));
        controller.abort();
      }, timeoutMs);
    })]);
  } catch (error) {
    if (error instanceof Error && /not accepted|timed out/.test(error.message)) throw error;
    throw new Error("We could not confirm your enquiry was sent. Check your connection and try again, or use our email or WhatsApp link. Your details have been kept.");
  } finally {
    clearTimeout(timer);
  }
}
