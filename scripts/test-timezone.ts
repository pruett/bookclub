import { getCurrentMonthRange, createFeaturedMonthDate, formatFeaturedMonth } from "../src/lib/utils/date";

function testTimezone() {
  console.log("🕐 Testing timezone handling...\n");
  
  // Show current month range that would be used for queries
  const { firstOfMonth, lastOfMonth } = getCurrentMonthRange();
  console.log("📅 Current month query range:");
  console.log(`   First of month: ${firstOfMonth.toISOString()} (${firstOfMonth.toUTCString()})`);
  console.log(`   Last of month:  ${lastOfMonth.toISOString()} (${lastOfMonth.toUTCString()})`);
  
  // Show August 2025 featured month date
  const augustDate = createFeaturedMonthDate(2025, 8);
  console.log("\n📚 August 2025 featured month date:");
  console.log(`   Stored as: ${augustDate.toISOString()} (${augustDate.toUTCString()})`);
  console.log(`   Displays as: ${formatFeaturedMonth(augustDate)}`);
  
  // Check if August books would be found in August
  const augustRange = {
    firstOfMonth: createFeaturedMonthDate(2025, 8),
    lastOfMonth: new Date(Date.UTC(2025, 7, 31)) // Last day of August
  };
  
  console.log("\n🔍 August query simulation:");
  console.log(`   August range: ${augustRange.firstOfMonth.toISOString()} to ${augustRange.lastOfMonth.toISOString()}`);
  console.log(`   Would August books be found? ${augustDate >= augustRange.firstOfMonth && augustDate <= augustRange.lastOfMonth ? '✅ YES' : '❌ NO'}`);
  
  // Show local timezone info
  console.log("\n🌍 Local timezone info:");
  console.log(`   Current time: ${new Date().toString()}`);
  console.log(`   Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
  console.log(`   UTC offset: ${-new Date().getTimezoneOffset() / 60} hours`);
}

testTimezone();