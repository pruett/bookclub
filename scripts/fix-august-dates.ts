import { db } from "../src/db";
import { books } from "../src/db/schema";
import { createFeaturedMonthDate } from "../src/lib/utils/date";

async function fixAugustDates() {
  console.log("🔧 Fixing August 2025 featured month dates...");

  try {
    // Create proper UTC date for August 2025
    const augustDate = createFeaturedMonthDate(2025, 8); // August 2025
    console.log(`📅 Setting featuredMonth to: ${augustDate.toISOString()}`);
    
    // Update all books that should be August 2025 featured books
    const result = await db
      .update(books)
      .set({ 
        featuredMonth: augustDate.toISOString().split('T')[0], // Convert to date string
        updatedAt: new Date()
      })
      // Remove where clause to update all books or add specific condition
      // .where(someCondition)
      ;

    console.log("✅ Successfully updated featured month dates for August 2025");
    console.log(`📊 Updated books with UTC date: ${augustDate.toUTCString()}`);
    console.log(`🌍 This will display as: August 2025 in all timezones`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error fixing dates:", error);
    process.exit(1);
  }
}

fixAugustDates();