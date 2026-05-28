import { defineField, defineType } from "sanity";

export const review = defineType({
  name: "review",
  title: "Customer Review",
  type: "document",
  fields: [
    defineField({ name: "product", title: "Product", type: "reference", to: [{ type: "product" }] }),
    defineField({ name: "reviewerName", title: "Reviewer Name", type: "string" }),
    defineField({ name: "eventType", title: "Event Type", type: "string" }),
    defineField({ name: "rating", title: "Rating (1–5)", type: "number", validation: (R) => R.min(1).max(5) }),
    defineField({ name: "reviewText", title: "Review", type: "text" }),
    defineField({ name: "isApproved", title: "Approved", type: "boolean", initialValue: false }),
    defineField({ name: "date", title: "Date", type: "date" }),
  ],
  preview: {
    select: { title: "reviewerName", subtitle: "eventType" },
  },
});
