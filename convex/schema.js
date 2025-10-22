import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    name: v.string(),
    email: v.string(),
    imageUrl: v.optional(v.string()),
    username: v.optional(v.string()),
    tokenIdentifier: v.string(),
    createdAt: v.number(),
    lastActiveAt: v.number(),
  })
    .index("by_token", ["tokenIdentifier"])
    .index("by_username", ["username"], { unique: true })
    .index("by_email", ["email"], { unique: true })
    .searchIndex("search_name", { searchField: "name" })
    .searchIndex("search_email", { searchField: "email" }),

  posts: defineTable({
    //Core fields
    title: v.string(),
    content: v.string(),
    authorId: v.id("users"),
    status: v.union(v.literal("draft"), v.literal("published")),

    //Metadata
    tags: v.array(v.string()),
    category: v.optional(v.string()),
    featuredImage: v.optional(v.string()),

    //Timestamps
    createdAt: v.number(),
    publishedAt: v.number(),
    updatedAt: v.number(),
    scheduledFor: v.optional(v.number()),

    //Analytics
    viewCount: v.number(),
    likeCount: v.number(),
  })
    .index("by_author", ["authorId", "createdAt"])
    .index("by_status", ["status"])
    .index("by_published", ["publishedAt", "status"])
    .index("by_author_status", ["authorId", "status"])
    .searchIndex("search_content", { searchField: "title" }),

  comments: defineTable({
    postId: v.id("posts"),
    authorId: v.id("users"),
    authorName: v.string(),
    authorEmail: v.optional(v.string()),

    content: v.string(),
    status: v.union(
      v.literal("approved"),
      v.literal("pending"),
      v.literal("rejected")
    ),

    createdAt: v.number(),
  })
    .index("by_post", ["postId"])
    .index("by_author", ["authorId"])
    .index("by_post_status", ["postId", "status"]),

  likes: defineTable({
    postId: v.id("posts"),
    userId: v.optional(v.id("users")),
    createdAt: v.number(),
  })
    .index("by_post", ["postId"])
    .index("by_user", ["userId"])
    .index("by_post_user", ["postId", "userId"]),

  follows: defineTable({
    followerId: v.id("users"),
    followingId: v.id("users"),
    createdAt: v.number(),
  })
    .index("by_follower", ["followerId"])
    .index("by_following", ["followingId"])
    .index("by_relationship", ["followerId", "followingId"]),

  dailyStats: defineTable({
    postId: v.id("posts"),
    date: v.string(), // Format: YYYY-MM-DD
    views: v.number(),
    likes: v.number(),
    comments: v.number(),
  })
    .index("by_post_date", ["postId", "date"])
    .index("by_date", ["date"])
    .index("by_post", ["postId"]),
});
