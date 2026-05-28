import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Quote", type: "text" }),
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "role", title: "Role", type: "string", description: 'e.g. "Bride", "Event Planner"' }),
    defineField({ name: "eventType", title: "Event Type", type: "string" }),
    defineField({ name: "rating", title: "Rating (1–5)", type: "number", initialValue: 5 }),
    defineField({ name: "isActive", title: "Active", type: "boolean", initialValue: true }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
