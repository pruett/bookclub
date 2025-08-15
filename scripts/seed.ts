import { db } from "../src/db";
import { books } from "../src/db/schema";
import { nanoid } from "nanoid";

async function seed() {
  console.log("🌱 Seeding database...");

  try {
    // Insert "A Man's Search For Meaning" as the featured book for January 2025
    const bookId = nanoid();
    
    await db.insert(books).values({
      id: bookId,
      title: "Man's Search for Meaning",
      author: "Viktor E. Frankl",
      isbn: "9780807014295",
      description: "A prominent Viennese psychiatrist before the war, Viktor Frankl was uniquely able to observe the way that he and other inmates coped with the experience of being in Auschwitz. He noticed that it was not the physically strongest who survived, but those who could find meaning in their existence. In this book, he shares his insights from the concentration camps and introduces his theory of logotherapy - the idea that our primary drive in life is not pleasure or power, but meaning.",
      pageCount: 165,
      publishedDate: "1946-01-01",
      coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/0807014295.01.L.jpg",
      featuredMonth: "2025-01-01", // January 2025
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("✅ Successfully seeded database with 'Man's Search for Meaning'");
    console.log(`📚 Book ID: ${bookId}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();