CREATE TABLE "visitors" (
	"id" serial PRIMARY KEY,
	"name" text,
	"email" text,
	"phone" text,
	"message" text,
	"page_url" text,
	"user_agent" text,
	"ip_address" text,
	"source" text DEFAULT 'page_view' NOT NULL,
	"visited_at" timestamp DEFAULT now()
);
