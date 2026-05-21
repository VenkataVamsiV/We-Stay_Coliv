import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const visitors = pgTable("visitors", {
  id: serial().primaryKey(),
  name: text("name"),
  email: text("email"),
  phone: text("phone"),
  message: text("message"),
  pageUrl: text("page_url"),
  userAgent: text("user_agent"),
  ipAddress: text("ip_address"),
  source: text("source").notNull().default("page_view"),
  visitedAt: timestamp("visited_at").defaultNow(),
});
