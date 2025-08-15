import { db } from "../src/db";
import { books, user, comments } from "../src/db/schema";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";

async function seedComments() {
  console.log("💬 Seeding comments database...");

  try {
    // Clear existing comments first
    await db.delete(comments);
    console.log("🗑️  Cleared existing comments");
    // First, get an existing book to comment on
    const existingBooks = await db.select().from(books).limit(1);
    if (existingBooks.length === 0) {
      console.error("❌ No books found in database. Please run seed script first.");
      process.exit(1);
    }
    const book = existingBooks[0];
    console.log(`📖 Using book: "${book.title}" by ${book.author}`);

    // Create some test users if they don't exist
    const testUsers = [
      {
        id: "user_1",
        name: "John Reader",
        email: "john@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=john",
      },
      {
        id: "user_2", 
        name: "Mike Thoughtful",
        email: "mike@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=mike",
      },
      {
        id: "user_3",
        name: "David Philosopher", 
        email: "david@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=david",
      },
      {
        id: "user_4",
        name: "Alex Deep",
        email: "alex@example.com", 
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=alex",
      },
    ];

    // Insert test users (ignore conflicts)
    for (const testUser of testUsers) {
      try {
        await db.insert(user).values({
          ...testUser,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
        console.log(`✅ Created user: ${testUser.name}`);
      } catch (error) {
        console.log(`👤 User ${testUser.name} already exists, skipping...`);
      }
    }

    // Create root comments
    const rootComments = [
      {
        id: "comment_1",
        bookId: book.id,
        userId: testUsers[0].id,
        parentId: null,
        content: "Just finished Chapter 3. The description of life in the concentration camps is incredibly moving. Frankl's ability to maintain hope in such circumstances is remarkable.",
        threadDepth: 0,
      },
      {
        id: "comment_2", 
        bookId: book.id,
        userId: testUsers[1].id,
        parentId: null,
        content: "The concept of finding meaning in suffering really resonates with me. Frankl shows that even in the worst circumstances, we have the freedom to choose our attitude. This connects to stoic philosophy in powerful ways.",
        threadDepth: 0,
      },
      {
        id: "comment_3",
        bookId: book.id,
        userId: testUsers[2].id,
        parentId: null,
        content: "How do you think Frankl's concept of logotherapy differs from traditional psychotherapy approaches? Is the focus on meaning rather than pleasure or power truly revolutionary?",
        threadDepth: 0,
      },
      {
        id: "comment_4",
        bookId: book.id,
        userId: testUsers[3].id,
        parentId: null,
        content: "\"Everything can be taken from a man but one thing: the last of human freedoms - to choose one's attitude in any given set of circumstances.\" This quote absolutely floored me.",
        threadDepth: 0,
      },
      {
        id: "comment_5",
        bookId: book.id,
        userId: testUsers[1].id,
        parentId: null,
        content: "Halfway through now. The second part about logotherapy is fascinating. It's amazing how Frankl developed these insights from his experiences.",
        threadDepth: 0,
      },
      {
        id: "comment_6",
        bookId: book.id,
        userId: testUsers[0].id,
        parentId: null,
        content: "The idea that we suffer not from trauma itself but from our attitude toward it is profound. This has implications far beyond the concentration camp experience - it applies to everyday challenges we all face.",
        threadDepth: 0,
      },
    ];

    // Insert root comments
    for (const comment of rootComments) {
      await db.insert(comments).values({
        ...comment,
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random time within last week
        updatedAt: new Date(),
      });
      console.log(`💬 Created comment by ${testUsers.find(u => u.id === comment.userId)?.name}`);
    }

    // Create replies to some root comments
    const replies = [
      // Replies to comment 1
      {
        id: "reply_1_1",
        bookId: book.id,
        userId: testUsers[1].id,
        parentId: "comment_1",
        content: "I had the same reaction at that chapter. The way he describes maintaining dignity even when stripped of everything else is powerful.",
        threadDepth: 1,
      },
      {
        id: "reply_1_2", 
        bookId: book.id,
        userId: testUsers[2].id,
        parentId: "comment_1",
        content: "What struck me most was how he helped other prisoners find hope. True leadership in the darkest circumstances.",
        threadDepth: 1,
      },

      // Replies to comment 2
      {
        id: "reply_2_1",
        bookId: book.id,
        userId: testUsers[3].id,
        parentId: "comment_2",
        content: "Absolutely! It reminds me of Marcus Aurelius: 'You have power over your mind - not outside events. Realize this, and you will find strength.'",
        threadDepth: 1,
      },
      {
        id: "reply_2_2",
        bookId: book.id,
        userId: testUsers[0].id,
        parentId: "comment_2",
        content: "Do you think this philosophy works for everyone? I wonder if some personalities are naturally more inclined to find meaning in suffering.",
        threadDepth: 1,
      },

      // Replies to comment 3
      {
        id: "reply_3_1",
        bookId: book.id,
        userId: testUsers[1].id,
        parentId: "comment_3",
        content: "I think logotherapy was revolutionary for its time. Instead of focusing on past trauma (Freud) or power drives (Adler), it focuses on future meaning and purpose. Very forward-looking.",
        threadDepth: 1,
      },

      // Replies to comment 4
      {
        id: "reply_4_1",
        bookId: book.id,
        userId: testUsers[2].id,
        parentId: "comment_4", 
        content: "This is probably the most quoted line from the book, and for good reason. It's the core of his entire philosophy.",
        threadDepth: 1,
      },
      {
        id: "reply_4_2",
        bookId: book.id,
        userId: testUsers[0].id,
        parentId: "comment_4",
        content: "I've been thinking about this quote all week. It's changed how I approach daily frustrations.",
        threadDepth: 1,
      },
    ];

    // Insert replies
    for (const reply of replies) {
      await db.insert(comments).values({
        ...reply,
        createdAt: new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000), // Random time within last 5 days
        updatedAt: new Date(),
      });
      console.log(`  ↳ Reply by ${testUsers.find(u => u.id === reply.userId)?.name}`);
    }

    // Create nested replies (replies to replies)
    const nestedReplies = [
      {
        id: "nested_reply_1",
        bookId: book.id,
        userId: testUsers[3].id,
        parentId: "reply_2_1", // Reply to the stoicism comment
        content: "Great connection to Stoicism! I'd also add that Nietzsche's 'He who has a why to live for can bear almost any how' seems directly related to Frankl's work.",
        threadDepth: 2,
      },
      {
        id: "nested_reply_2",
        bookId: book.id,
        userId: testUsers[1].id,
        parentId: "reply_2_2", // Reply to the personality question
        content: "That's a fascinating question. I think some people might be naturally more resilient, but Frankl suggests meaning-making is a skill that can be developed.",
        threadDepth: 2,
      },
    ];

    // Insert nested replies
    for (const nestedReply of nestedReplies) {
      await db.insert(comments).values({
        ...nestedReply,
        createdAt: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000), // Random time within last 3 days
        updatedAt: new Date(),
      });
      console.log(`    ↳ Nested reply by ${testUsers.find(u => u.id === nestedReply.userId)?.name}`);
    }

    console.log("\n🎉 Successfully seeded comments:");
    console.log(`📚 Book: ${book.title}`);
    console.log(`👥 Users: ${testUsers.length} test users`);
    console.log(`💬 Root Comments: ${rootComments.length}`);
    console.log(`↳ Replies: ${replies.length}`);
    console.log(`  ↳ Nested Replies: ${nestedReplies.length}`);
    console.log(`📊 Total Comments: ${rootComments.length + replies.length + nestedReplies.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding comments:", error);
    process.exit(1);
  }
}

seedComments();