import { db } from "../src/db";
import { user, readers, books } from "../src/db/schema";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";

const BOOK_ID = "bSU5G7fpVFPCK_NPGhTTr";

async function seedReaders() {
  console.log("👥 Seeding readers database...");

  try {
    // First, verify the book exists
    const existingBook = await db.select().from(books).where(eq(books.id, BOOK_ID)).limit(1);
    if (existingBook.length === 0) {
      console.error(`❌ Book with ID ${BOOK_ID} not found in database.`);
      process.exit(1);
    }
    const book = existingBook[0];
    console.log(`📖 Using book: "${book.title}" by ${book.author}`);
    const totalPages = book.pageCount || 300;

    // Create diverse test users for readers
    const testUsers = [
      {
        id: "reader_alex",
        name: "Alex Johnson", 
        email: "alex.johnson@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=alex",
      },
      {
        id: "reader_sarah",
        name: "Sarah Chen",
        email: "sarah.chen@example.com", 
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=sarah",
      },
      {
        id: "reader_marcus",
        name: "Marcus Williams",
        email: "marcus.williams@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=marcus",
      },
      {
        id: "reader_emma",
        name: "Emma Davis",
        email: "emma.davis@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=emma",
      },
      {
        id: "reader_james",
        name: "James Rodriguez",
        email: "james.rodriguez@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=james",
      },
      {
        id: "reader_olivia",
        name: "Olivia Taylor",
        email: "olivia.taylor@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=olivia",
      },
      {
        id: "reader_michael",
        name: "Michael Brown",
        email: "michael.brown@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=michael",
      },
      {
        id: "reader_sophia",
        name: "Sophia Anderson",
        email: "sophia.anderson@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=sophia",
      },
      {
        id: "reader_david",
        name: "David Miller",
        email: "david.miller@example.com", 
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=david",
      },
      {
        id: "reader_ava",
        name: "Ava Wilson",
        email: "ava.wilson@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=ava",
      },
      {
        id: "reader_noah",
        name: "Noah Garcia",
        email: "noah.garcia@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/boy?username=noah",
      },
      {
        id: "reader_mia",
        name: "Mia Martinez",
        email: "mia.martinez@example.com",
        emailVerified: true,
        image: "https://avatar.iran.liara.run/public/girl?username=mia",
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

    // Create readers with varying progress
    const readerProgressData = [
      { userId: testUsers[0].id, currentPage: 25, currentChapter: "Chapter 2", status: "reading" as const },
      { userId: testUsers[1].id, currentPage: 89, currentChapter: "Chapter 7", status: "reading" as const },
      { userId: testUsers[2].id, currentPage: 156, currentChapter: "Chapter 12", status: "reading" as const },
      { userId: testUsers[3].id, currentPage: 203, currentChapter: "Chapter 15", status: "reading" as const },
      { userId: testUsers[4].id, currentPage: totalPages, currentChapter: "Epilogue", status: "completed" as const },
      { userId: testUsers[5].id, currentPage: 45, currentChapter: "Chapter 4", status: "reading" as const },
      { userId: testUsers[6].id, currentPage: 112, currentChapter: "Chapter 9", status: "reading" as const },
      { userId: testUsers[7].id, currentPage: 178, currentChapter: "Chapter 13", status: "reading" as const },
      { userId: testUsers[8].id, currentPage: 67, currentChapter: "Chapter 5", status: "reading" as const },
      { userId: testUsers[9].id, currentPage: 134, currentChapter: "Chapter 10", status: "reading" as const },
      { userId: testUsers[10].id, currentPage: 12, currentChapter: "Chapter 1", status: "reading" as const },
      { userId: testUsers[11].id, currentPage: totalPages, currentChapter: "Epilogue", status: "completed" as const },
    ];

    // Clear existing readers for this book
    await db.delete(readers).where(eq(readers.bookId, BOOK_ID));
    console.log("🗑️  Cleared existing readers for this book");

    // Insert reader progress data
    for (let i = 0; i < readerProgressData.length; i++) {
      const readerData = readerProgressData[i];
      const user = testUsers[i];
      
      const startedDaysAgo = Math.floor(Math.random() * 14) + 1; // 1-14 days ago
      const startedAt = new Date(Date.now() - startedDaysAgo * 24 * 60 * 60 * 1000);
      
      const completedAt = readerData.status === "completed" 
        ? new Date(Date.now() - Math.floor(Math.random() * 3) * 24 * 60 * 60 * 1000) // 0-3 days ago
        : null;

      await db.insert(readers).values({
        id: nanoid(),
        userId: readerData.userId,
        bookId: BOOK_ID,
        status: readerData.status,
        currentPage: readerData.currentPage,
        currentChapter: readerData.currentChapter,
        startedAt,
        completedAt,
        createdAt: startedAt,
        updatedAt: new Date(),
      });

      const progressPercent = Math.round((readerData.currentPage / totalPages) * 100);
      console.log(`📚 ${user.name}: ${readerData.currentPage}/${totalPages} pages (${progressPercent}%) - ${readerData.status}`);
    }

    console.log("\n🎉 Successfully seeded readers:");
    console.log(`📖 Book: ${book.title}`);
    console.log(`👥 Readers: ${readerProgressData.length} readers with varying progress`);
    console.log(`📊 Progress range: 4% - 100%`);
    console.log(`📈 Average progress: ${Math.round(readerProgressData.reduce((sum, r) => sum + (r.currentPage / totalPages) * 100, 0) / readerProgressData.length)}%`);
    console.log(`✅ Completed: ${readerProgressData.filter(r => r.status === "completed").length} readers`);
    console.log(`📖 Still reading: ${readerProgressData.filter(r => r.status === "reading").length} readers`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding readers:", error);
    process.exit(1);
  }
}

seedReaders();