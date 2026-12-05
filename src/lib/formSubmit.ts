export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
export const WEB3FORMS_ACCESS_KEY = "c0573f7d-6191-4374-bc31-ee70ee9fa226";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isLikelyValidUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.length < 4) return false;
  return /\.[a-z]{2,}/i.test(trimmed);
}

export function trackFormConversion(): void {
  try {
    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "conversion", {
        send_to: "AW-18133653660/tyjNCN6l37IcEJyx5sZD",
      });
    }
  } catch {
    // Non-blocking analytics failure
  }
}

export interface SubmitWeb3FormParams {
  subject: string;
  fromName: string;
  name: string;
  email: string;
  message: string;
  fields?: Record<string, string | undefined>;
  timeoutMs?: number;
}

export interface SubmitWeb3FormResult {
  success: boolean;
  message: string;
}

export async function submitWeb3Form({
  subject,
  fromName,
  name,
  email,
  message,
  fields = {},
  timeoutMs = 15000,
}: SubmitWeb3FormParams): Promise<SubmitWeb3FormResult> {
  const cleanName = name.trim() || "Website Visitor";
  const cleanEmail = email.trim();
  const cleanMessage = message.trim() || subject;

  const formData = new FormData();
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", subject.trim());
  formData.append("from_name", fromName.trim());
  formData.append("name", cleanName);
  formData.append("email", cleanEmail);
  formData.append("replyto", cleanEmail);
  formData.append("message", cleanMessage);

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      formData.append(key, String(value).trim());
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
      signal: controller.signal,
    });

    const rawText = await response.text();
    let parsed: { success?: boolean; message?: string } | null = null;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = null;
    }

    if (response.ok && parsed?.success) {
      return {
        success: true,
        message: parsed.message || "Form submitted successfully.",
      };
    }

    return {
      success: false,
      message:
        parsed?.message ||
        "We could not submit your request right now. Please try again or email sheunhost@gmail.com directly.",
    };
  } catch (err: any) {
    if (err?.name === "AbortError") {
      return {
        success: false,
        message:
          "Request timed out while sending your form. Please check your connection and try again.",
      };
    }
    return {
      success: false,
      message:
        "Connection error while submitting your form. Please check your internet connection or email sheunhost@gmail.com.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
