import { Router, type IRouter } from "express";
import { SubmitContactBody, SubmitContactResponse } from "@workspace/api-zod";
import { db, contactsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parseResult = SubmitContactBody.safeParse(req.body);
  if (!parseResult.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { name, email, message } = parseResult.data;

  try {
    await db.insert(contactsTable).values({ name, email, message });
    const response = SubmitContactResponse.parse({
      success: true,
      message: "Thank you for reaching out! I'll get back to you soon.",
    });
    res.json(response);
  } catch (err) {
    req.log.error({ err }, "Failed to save contact message");
    res.status(500).json({ error: "Failed to save message" });
  }
});

export default router;
