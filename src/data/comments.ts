import "server-only";

import { db } from "@/db";
import { comments, user } from "@/db/schema";
import { eq, desc, asc, sql } from "drizzle-orm";
import { cache } from "react";

export const getBookComments = cache(async (bookId: string) => {
  const result = await db
    .select({
      id: comments.id,
      bookId: comments.bookId,
      userId: comments.userId,
      parentId: comments.parentId,
      content: comments.content,
      threadDepth: comments.threadDepth,
      createdAt: comments.createdAt,
      updatedAt: comments.updatedAt,
      user: {
        id: user.id,
        name: user.name,
        image: user.image,
      },
      // Count replies
      replyCount: sql<string>`(
        SELECT COUNT(*)
        FROM ${comments} AS replies
        WHERE replies.parent_id = ${comments.id}
      )`,
    })
    .from(comments)
    .leftJoin(user, eq(comments.userId, user.id))
    .where(eq(comments.bookId, bookId))
    .orderBy(
      asc(comments.parentId),
      asc(comments.threadDepth),
      desc(comments.createdAt)
    );

  return result;
});

export type BookComment = Awaited<ReturnType<typeof getBookComments>>[number];

// New function to get comments with nested replies
export const getBookCommentsWithReplies = cache(async (bookId: string) => {
  // First get all comments for the book
  const allComments = await getBookComments(bookId);

  // Build a hierarchy: comments with their direct replies
  const buildCommentTree = (
    parentId: string | null
  ): BookCommentWithReplies[] => {
    return allComments
      .filter((comment) => comment.parentId === parentId)
      .map((comment) => ({
        ...comment,
        replies: buildCommentTree(comment.id),
      }))
      .sort((a, b) => {
        // Root comments: newest first, replies: oldest first
        if (parentId === null) {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        } else {
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
        }
      });
  };

  return buildCommentTree(null);
});

export type BookCommentWithReplies = BookComment & {
  replies: BookCommentWithReplies[];
};
