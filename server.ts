
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cookieParser from "cookie-parser";
import Stripe from "stripe";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

let _aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!_aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not set.");
    }
    _aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return _aiClient;
}

let stripeClient = null;
function getStripe() {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (key) {
      stripeClient = new Stripe(key, { apiVersion: '2025-01-27.acacia' as any });
    }
  }
  return stripeClient;
}

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(cookieParser());

app.post('/api/create-checkout-session', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({ error: 'Stripe is not configured on the server.' });
  }

  try {
    const { courseId, title, price, uid } = req.body;
    
    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: title,
              description: `Course ID: ${courseId}`,
            },
            unit_amount: Math.round(price * 100), // in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.APP_URL || 'http://localhost:3000'}/?payment_success=true&courseId=${courseId}&orderId={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.APP_URL || 'http://localhost:3000'}/?payment_canceled=true`,
      metadata: {
        courseId,
        uid,
      }
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
});

const getRedirectUri = (req) => {
  const appUrl = process.env.APP_URL || `http://${req.headers.host}`;
  return `${appUrl}/auth/callback`;
};

app.get("/api/auth/url", (req, res) => {
  const redirectUri = getRedirectUri(req);
  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.LINKEDIN_CLIENT_ID || "",
    redirect_uri: redirectUri,
    state: "foobar",
    scope: "r_liteprofile r_emailaddress",
  });
  const authUrl = `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`;
  res.json({ url: authUrl });
});

app.get(["/auth/callback", "/auth/callback/"], async (req, res) => {
  const { code, error, error_description } = req.query;
  if (error) {
    return res.status(400).send(`Authentication error: ${error_description}`);
  }
  if (!code) {
    return res.status(400).send("No code provided");
  }
  const redirectUri = getRedirectUri(req);
  try {
    const tokenResponse = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code: code as string,
        client_id: process.env.LINKEDIN_CLIENT_ID || "",
        client_secret: process.env.LINKEDIN_CLIENT_SECRET || "",
        redirect_uri: redirectUri,
      }),
    });
    const tokenData = await tokenResponse.json();
    if (!tokenResponse.ok) {
      throw new Error(tokenData.error_description || "Failed to exchange token");
    }
    res.cookie("linkedin_token", tokenData.access_token, {
      secure: true,
      sameSite: "none",
      httpOnly: true,
      maxAge: tokenData.expires_in * 1000,
    });
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>Authentication successful. This window should close automatically.</p>
        </body>
      </html>
    `);
  } catch (err) {
    console.error("Callback error:", err);
    res.status(500).send(`Error during authentication: ${err.message}`);
  }
});

app.get("/api/linkedin/sync", async (req, res) => {
  const token = req.cookies.linkedin_token;
  if (!token) {
    return res.status(401).json({ error: "Not authenticated with LinkedIn" });
  }
  try {
    const profileResponse = await fetch("https://api.linkedin.com/v2/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!profileResponse.ok) {
      const err = await profileResponse.json();
      throw new Error(err.message || "Failed to fetch profile");
    }
    const profileData = await profileResponse.json();
    res.json({
      success: true,
      profile: profileData,
      note: "Standard LinkedIn API does not return full professional experience without 'r_fullprofile' enterprise permission."
    });
  } catch (err) {
    console.error("Sync error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { history, message, isComplex } = req.body;
    const model = isComplex ? "gemini-3.1-pro-preview" : "gemini-3.5-flash";
    const config: any = {
      systemInstruction: "You are an AI assistant for Ahmed Samir Elhussieny's portfolio website. Emphasize his extensive expertise, his background in Automotive Engineering, Robotics coaching, and Mercedes-Benz training. When asked for contact details, provide his emails: ahmed.samir.elhussieny@gmail.com and a.elhussieny@outlook.com. Keep answers concise, helpful, and highly professional.",
    };

    if (isComplex) {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
    }

    const ai = getAiClient();
    const chat = ai.chats.create({
      model,
      config,
      history: history || []
    });

    const responseStream = await chat.sendMessageStream({ message });

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    for await (const chunk of responseStream) {
      if (chunk.text) {
        res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
      }
    }
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (err) {
    console.error("Gemini API error:", err);
    res.status(500).json({ error: err.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}
startServer();
