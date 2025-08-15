import { db } from "../src/db";
import { books } from "../src/db/schema";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { createFeaturedMonthDate } from "../src/lib/utils/date";

async function seedAugustBooks() {
  console.log("📚 Seeding August 2025 books...");

  try {
    // First, update existing "Man's Search for Meaning" to August 2025
    console.log("🔄 Updating existing book to August 2025...");
    await db
      .update(books)
      .set({ 
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
        updatedAt: new Date()
      })
      .where(eq(books.title, "Man's Search for Meaning"));
    console.log("✅ Updated 'Man's Search for Meaning' to August 2025");

    // Add 4 more books for August 2025
    const newBooks = [
      {
        id: nanoid(),
        title: "Atomic Habits",
        author: "James Clear",
        isbn: "9780735211292",
        description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones. James Clear draws on the most proven ideas from biology, psychology, and neuroscience to create an easy-to-understand guide for making good habits inevitable and bad habits impossible.",
        pageCount: 320,
        publishedDate: "2018-10-16",
        coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/0735211299.01.L.jpg",
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
      },
      {
        id: nanoid(),
        title: "The 7 Habits of Highly Effective People",
        author: "Stephen R. Covey",
        isbn: "9781451639611",
        description: "One of the most inspiring and impactful books ever written, The 7 Habits of Highly Effective People has captivated millions of readers for nearly three decades. It has transformed the lives of presidents and CEOs, teachers and parents—millions of people of all ages and occupations.",
        pageCount: 432,
        publishedDate: "1989-08-15",
        coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/1451639619.01.L.jpg",
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
      },
      {
        id: nanoid(),
        title: "Mindset: The New Psychology of Success",
        author: "Carol S. Dweck",
        isbn: "9780345472328",
        description: "After decades of research, world-renowned Stanford University psychologist Carol S. Dweck, Ph.D., discovered a simple but groundbreaking idea: the power of mindset. In this brilliant book, she shows how success in school, work, sports, the arts, and almost every area of human endeavor can be dramatically influenced by how we think about our talents and abilities.",
        pageCount: 320,
        publishedDate: "2006-02-28",
        coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/0345472322.01.L.jpg",
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
      },
      {
        id: nanoid(),
        title: "The Power of Now",
        author: "Eckhart Tolle",
        isbn: "9781577314806",
        description: "The Power of Now shows you that every minute you spend worrying about the future or regretting the past is a minute lost, because really all you have to live in is the present, the now. The author says that people create their own suffering by living in the past or future, rather than in the present.",
        pageCount: 236,
        publishedDate: "1997-01-01",
        coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/1577314808.01.L.jpg",
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
      },
      {
        id: nanoid(),
        title: "Dune",
        author: "Frank Herbert",
        isbn: "9780441013593",
        description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange, a drug capable of extending life and enhancing consciousness. Coveted across the known universe, melange is a prize worth killing for.",
        pageCount: 688,
        publishedDate: "1965-08-01",
        coverImageUrl: "https://images-na.ssl-images-amazon.com/images/P/0441013597.01.L.jpg",
        featuredMonth: createFeaturedMonthDate(2025, 8).toISOString().split('T')[0],
      }
    ];

    // Insert all new books
    for (const book of newBooks) {
      await db.insert(books).values({
        ...book,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log(`✅ Added "${book.title}" by ${book.author}`);
    }

    console.log("\n🎉 Successfully seeded 5 books for August 2025:");
    console.log("1. Man's Search for Meaning (updated)");
    console.log("2. Atomic Habits");
    console.log("3. The 7 Habits of Highly Effective People");
    console.log("4. Mindset: The New Psychology of Success");
    console.log("5. The Power of Now");
    console.log("6. Dune");
    console.log("\n📅 All books set for featured month: August 2025");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding books:", error);
    process.exit(1);
  }
}

seedAugustBooks();