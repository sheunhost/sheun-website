import express from "express";
import path from "path";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Health check and Config verify
  app.get("/api/connect/status", (req, res) => {
    res.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      geminiKeyPresent: !!process.env.GEMINI_API_KEY,
      nodeEnv: process.env.NODE_ENV || "development",
    });
  });

  const isValidEmail = (email: unknown): email is string => {
    if (typeof email !== "string") return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  };

  // Subscription endpoint (Web3Forms handles direct form notifications)
  app.post("/api/connect/subscribe", (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim() : "";
    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        error: "Please provide a valid email address.",
      });
    }
    return res.status(200).json({ success: true, message: "Subscription received", email });
  });

  // SEO Review Booking Notification Endpoint
  app.post("/api/booking/seo-review", async (req, res) => {
    const customerName = typeof req.body?.customerName === "string" ? req.body.customerName.trim() : "";
    const shopifyStoreUrl = typeof req.body?.shopifyStoreUrl === "string" ? req.body.shopifyStoreUrl.trim() : "";
    const workEmail = typeof req.body?.workEmail === "string" ? req.body.workEmail.trim() : "";
    const monthlyOrganicRevenue =
      typeof req.body?.monthlyOrganicRevenue === "string" ? req.body.monthlyOrganicRevenue.trim() : "";
    const submissionDate = typeof req.body?.submissionDate === "string" ? req.body.submissionDate.trim() : "";

    console.log("[Backend: SEO Review Booking Received]", {
      customerName,
      shopifyStoreUrl,
      workEmail,
      monthlyOrganicRevenue,
      submissionDate
    });

    if (!customerName || !shopifyStoreUrl || !isValidEmail(workEmail)) {
      return res.status(400).json({
        success: false,
        error: "Missing or invalid required fields: Customer Name, Shopify Store URL, and valid Work Email are required."
      });
    }

    const formattedDate = submissionDate || new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium"
    });

    const emailTemplate = `NEW SEO REVIEW BOOKING\n\nCustomer Name: ${customerName}\nShopify Store URL: ${shopifyStoreUrl}\nWork Email: ${workEmail}\nMonthly Organic Revenue: ${monthlyOrganicRevenue || "Not specified"}\nSubmission Date: ${formattedDate}`;

    console.log("[Backend: Formatted Email Notification Content]:\n" + emailTemplate);

    return res.status(200).json({
      success: true,
      message: "SEO Review Booking received and processed successfully",
      data: {
        customerName,
        shopifyStoreUrl,
        workEmail,
        monthlyOrganicRevenue: monthlyOrganicRevenue || "Not specified",
        submissionDate: formattedDate,
        emailTemplate
      }
    });
  });

  // Gemini 3.8 Flash AI Chatbot Endpoint
  app.post("/api/gemini/chat", async (req, res) => {
    const { messages, prompt } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("[Gemini Chat] Missing GEMINI_API_KEY");
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is not configured on the server.",
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const contents = Array.isArray(messages) && messages.length > 0
        ? messages.map((m: { role: string; content: string }) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
          }))
        : [{ role: "user", parts: [{ text: prompt || "Hello" }] }];

      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents,
        config: {
          systemInstruction:
            "You are Sheun Hub's AI Assistant and Shopify Growth Specialist. You help store merchants and business owners with Shopify store development, WooCommerce to Shopify migrations, speed optimization (Core Web Vitals), 48-Hour Technical SEO Sprints, Conversion Rate Optimization (CRO), custom Liquid sections, and e-commerce growth strategies. Speak in a helpful, friendly, knowledgeable, professional tone. Keep answers clear, well-structured, and concise.",
        },
      });

      const reply = response.text || "I am analyzing your e-commerce project goals. How else can I assist with your Shopify store?";
      res.json({ reply });
    } catch (err: any) {
      console.error("[Gemini Chat] API Error:", err);
      res.status(500).json({
        error: "Failed to process AI chat response",
        details: err?.message || "Unknown error",
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const fs = await import("fs");
    const distPath = path.join(process.cwd(), "dist");

    const permanentRedirects: Record<string, string> = {
      "/services/migration": "/shopify-migration",
      "/seo-sprint": "/shopify-seo-sprint",
      "/audit": "/shopify-store-audit",
      "/portfolio/hairburst_1": "/portfolio",
      "/visualizer": "/portfolio",
      "/blog/1": "/blog/shopify-settings-guide",
      "/blog/2": "/blog/shopify-speed-optimization",
      "/blog/3": "/blog/best-dropshipping-apps",
      "/blog/4": "/blog/fashion-dropshipping-guide",
      "/blog/5": "/blog/woocommerce-to-shopify-migration",
      "/blog/6": "/blog/shopify-seo-guide",
      "/blog/7": "/blog/leveraging-shopify-markets",
      "/blog/8": "/blog/shopify-not-converting",
      "/shopify-settings-guide": "/blog/shopify-settings-guide",
      "/shopify-speed-optimization": "/blog/shopify-speed-optimization",
      "/best-dropshipping-apps": "/blog/best-dropshipping-apps",
      "/fashion-dropshipping-guide": "/blog/fashion-dropshipping-guide",
      "/woocommerce-to-shopify-migration": "/blog/woocommerce-to-shopify-migration",
      "/shopify-seo-guide": "/blog/shopify-seo-guide",
      "/leveraging-shopify-markets": "/blog/leveraging-shopify-markets",
      "/shopify-not-converting": "/blog/shopify-not-converting",
      "/conversion-killers": "/blog/shopify-not-converting",
      "/automation/services/workflow": "/automation/services/ai-workflow-automation",
      "/automation/services/gohighlevel": "/automation/services/gohighlevel-crm",
      "/automation/services/chatbot": "/automation/services/ai-chatbots",
      "/automation/services/voice": "/automation/services/ai-voice-agents",
      "/automation/services/business-process": "/automation/services/business-process-automation",
      "/automation/services/crm-migration": "/automation/services/crm-integration",
      "/automation/services/email-marketing": "/automation/services/email-marketing-automation",
      "/automation/services/api": "/automation/services/custom-api-n8n-zapier",
    };

    app.use((req, res, next) => {
      const cleanPath = req.path.length > 1 ? req.path.replace(/\/+$/, "") : req.path;
      const target = permanentRedirects[cleanPath];
      if (target) {
        return res.redirect(301, target);
      }
      next();
    });

    app.use(express.static(distPath, { index: "index.html", redirect: false }));

    app.get("*all", (req, res) => {
      const cleanPath = req.path.length > 1 ? req.path.replace(/\/+$/, "") : req.path;
      const candidate = cleanPath === "/"
        ? path.join(distPath, "index.html")
        : path.join(distPath, cleanPath.slice(1), "index.html");

      if (fs.existsSync(candidate)) {
        return res.status(200).sendFile(candidate);
      }

      const notFoundPath = path.join(distPath, "404.html");
      if (fs.existsSync(notFoundPath)) {
        return res.status(404).sendFile(notFoundPath);
      }
      return res.status(404).send("Page Not Found");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
