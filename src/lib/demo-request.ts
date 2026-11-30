export const demoSubject = "Clocktos institutional demo request";
export const enquiryInbox = "mohasina@voicedots.ai";
export const whatsappNumber = "+91 99625 90209";
export const whatsappEnquiryHref = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Clocktos, I'd like to enquire about your education ERP.")}`;

const fields = [
  ["institution", "Institution name"], ["website", "Website URL"], ["type", "Institution type"],
  ["country", "Country"], ["state", "State"], ["city", "City"], ["campuses", "Number of campuses"],
  ["students", "Approximate student strength"], ["name", "Contact name"], ["designation", "Designation"],
  ["email", "Business email"], ["telephone", "Telephone"], ["window", "Preferred meeting window"], ["message", "Message"],
] as const;

export function createDemoDraft(data: FormData, inbox: string) {
  if (!/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(inbox)) throw new Error("Invalid demo inbox");
  const body = fields.map(([key, label]) => `${label}: ${String(data.get(key) || "").trim() || "Not provided"}`).join("\n")
    + `\nPriority interests: ${data.getAll("interests").map(String).join(", ") || "Not provided"}\nData-use acknowledgement: ${data.get("acknowledgement") === "on" ? "Confirmed" : "Not confirmed"}`;
  return { body, href: `mailto:${inbox}?subject=${encodeURIComponent(demoSubject)}&body=${encodeURIComponent(body)}` };
}
