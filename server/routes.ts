import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertPurchaseOrderSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContactSubmission(validatedData);
      res.json(contact);
    } catch (error) {
      if (error instanceof Error && error.name === "ZodError") {
        res.status(400).json({ error: "Invalid form data", details: error });
      } else {
        res.status(500).json({ error: "Failed to submit contact form" });
      }
    }
  });

  // Get all contact submissions (optional - for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const contacts = await storage.getContactSubmissions();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve contact submissions" });
    }
  });

  // Purchase order submission
  app.post("/api/purchase", async (req, res) => {
    try {
      const validatedData = insertPurchaseOrderSchema.parse(req.body);
      const order = await storage.createPurchaseOrder(validatedData);
      res.json(order);
    } catch (error) {
      if (error instanceof Error && error.name === "ZodError") {
        res.status(400).json({ error: "Invalid order data", details: error });
      } else {
        res.status(500).json({ error: "Failed to submit purchase order" });
      }
    }
  });

  // Get all purchase orders (optional - for admin purposes)
  app.get("/api/purchase", async (req, res) => {
    try {
      const orders = await storage.getPurchaseOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve purchase orders" });
    }
  });

  // Get single purchase order by ID
  app.get("/api/purchase/:id", async (req, res) => {
    try {
      const order = await storage.getPurchaseOrder(req.params.id);
      if (!order) {
        res.status(404).json({ error: "Order not found" });
      } else {
        res.json(order);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve purchase order" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
