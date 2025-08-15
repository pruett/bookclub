/**
 * Geometric artwork generator for square book cover artwork
 * Creates scalable SVG artwork based on ISBN with defined probability rules
 */

// PROBABILITY CONFIGURATION - Global variables for easy tweaking
const LINE_PROBABILITIES = {
  ONE_LINE: 70,    // 70% chance to have 1 line
  TWO_LINES: 40,   // 40% chance to have 2 lines
  THREE_LINES: 10, // 10% chance to have 3 lines
};

const SHAPE_PROBABILITIES = {
  FIRST_SHAPE: 80, // 80% chance to have first shape
  SECOND_SHAPE: 30, // 30% chance to have second shape (if first exists)
  THIRD_SHAPE: 10, // 10% chance to have third shape (if second exists)
};

// LINE CONFIGURATION - removed fixed widths, now using random positioning

// Simple hash function to convert ISBN string to numbers for deterministic generation
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

// Generate multiple hash values from ISBN for different elements
function generateHashValues(isbn: string, count: number): number[] {
  const values: number[] = [];
  for (let i = 0; i < count; i++) {
    const hashValue = hashString(isbn + i.toString());
    if (isNaN(hashValue)) {
      console.warn(`Generated NaN hash value at index ${i} for ISBN ${isbn}`);
      values.push(Math.floor(Math.random() * 1000000)); // Fallback to random number
    } else {
      values.push(hashValue);
    }
  }
  return values;
}

// Element definitions for cleaner code
interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  strokeWidth: number;
  opacity: number;
}

interface Circle {
  cx: number;
  cy: number;
  radius: number;
  strokeWidth: number;
  opacity: number;
}

interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
  strokeWidth: number;
  opacity: number;
  rotation: number;
}

interface Triangle {
  points: string;
  strokeWidth: number;
  opacity: number;
  rotation: number;
  centerX: number;
  centerY: number;
}

// Removed collision detection - shapes can overlap

// Main artwork generation function - simplified and rule-based
function generateSquareArtwork(isbn: string, canvasSize: number) {
  console.log(`\n=== Generating Square Artwork ===`);
  console.log(`ISBN: ${isbn}`);
  console.log(`Canvas size: ${canvasSize}x${canvasSize}`);

  // Input validation
  if (isNaN(canvasSize) || canvasSize <= 0) {
    console.error(`Invalid canvas size: ${canvasSize}`);
    canvasSize = 300; // Safe fallback
  }

  // Generate hash values for decision making
  const hashValues = generateHashValues(isbn, 30);
  let hashIndex = 0;

  const elements = {
    lines: [] as Line[],
    circles: [] as Circle[],
    rectangles: [] as Rectangle[],
    triangles: [] as Triangle[],
  };

  // STEP 1: Generate Lines (0-3 possible, decreasing probability)
  // First decide how many lines to generate
  let lineCount = 0;
  const rand1 = hashValues[hashIndex++] % 100;
  const rand2 = hashValues[hashIndex++] % 100; 
  const rand3 = hashValues[hashIndex++] % 100;

  if (rand1 < LINE_PROBABILITIES.ONE_LINE) {
    lineCount = 1;
    if (rand2 < LINE_PROBABILITIES.TWO_LINES) {
      lineCount = 2;
      if (rand3 < LINE_PROBABILITIES.THREE_LINES) {
        lineCount = 3;
      }
    }
  }

  console.log(`Generating ${lineCount} lines (probabilities: 1=${LINE_PROBABILITIES.ONE_LINE}%, 2=${LINE_PROBABILITIES.TWO_LINES}%, 3=${LINE_PROBABILITIES.THREE_LINES}%)`);

  // Generate the determined number of lines
  for (let lineIndex = 0; lineIndex < lineCount; lineIndex++) {
    // Choose line width: either 50% or 100% of canvas width
    const widthPercent = hashValues[hashIndex++] % 2 === 0 ? 0.5 : 1.0; // Random choice between 50% or 100%
    const lineWidth = canvasSize * widthPercent;
    
    // Random y position for the line
    const y1 = (hashValues[hashIndex++] % 100) * canvasSize / 100; // 0-100% of height
    const y2 = (hashValues[hashIndex++] % 100) * canvasSize / 100; // 0-100% of height
    
    // Set x coordinates based on line width
    let x1: number, x2: number;
    
    if (widthPercent === 1.0) {
      // 100% width: line spans entire width (0 to canvasSize)
      x1 = 0;
      x2 = canvasSize;
    } else {
      // 50% width: line is centered horizontally
      const leftMargin = canvasSize * 0.25; // 25% margin on each side
      x1 = leftMargin;
      x2 = leftMargin + lineWidth;
    }

    // Random stroke width (1-4px as requested)
    const strokeWidth = 1 + (hashValues[hashIndex++] % 4); // 1-4px stroke

    // Random opacity
    const opacity = 0.6 + (hashValues[hashIndex++] % 40) / 100; // 0.6-1.0 opacity

    // Validation
    if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2) || isNaN(strokeWidth) || isNaN(opacity)) {
      console.warn(`Line ${lineIndex + 1}: Invalid values, skipping...`);
      continue;
    }

    // Calculate actual line length
    const actualLength = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    
    console.log(
      `Line ${lineIndex + 1}: stroke=${strokeWidth}px, width=${Math.round(widthPercent * 100)}% (${lineWidth.toFixed(1)}px), length=${actualLength.toFixed(1)}px, from (${x1.toFixed(1)}, ${y1.toFixed(1)}) to (${x2.toFixed(1)}, ${y2.toFixed(1)}), opacity=${opacity.toFixed(2)}`
    );

    elements.lines.push({ x1, y1, x2, y2, strokeWidth, opacity });
  }

  // STEP 2: Geometric Shapes - Removed for now, focusing on line algorithms

  console.log(
    `Final element counts - Lines: ${elements.lines.length}, Circles: ${elements.circles.length}, Rectangles: ${elements.rectangles.length}, Triangles: ${elements.triangles.length}`
  );
  console.log(`=== Square Artwork Generation Complete ===\n`);

  return elements;
}

// Convert elements to SVG strings
function elementsToSVG(
  elements: ReturnType<typeof generateSquareArtwork>
): string {
  let svg = "";

  // Render lines
  elements.lines.forEach((line, index) => {
    console.log(`Rendering line ${index + 1}`);
    svg += `<line x1="${line.x1}" y1="${line.y1}" x2="${line.x2}" y2="${line.y2}" stroke="white" stroke-width="${line.strokeWidth}" opacity="${line.opacity}" />\n    `;
  });

  // Render circles
  elements.circles.forEach((circle, index) => {
    console.log(`Rendering circle ${index + 1}`);
    svg += `<circle cx="${circle.cx}" cy="${circle.cy}" r="${circle.radius}" stroke="white" stroke-width="${circle.strokeWidth}" fill="none" opacity="${circle.opacity}" />\n    `;
  });

  // Render rectangles
  elements.rectangles.forEach((rect, index) => {
    console.log(`Rendering rectangle ${index + 1}`);
    const transform =
      rect.rotation !== 0
        ? `transform="rotate(${rect.rotation} ${rect.x + rect.width / 2} ${rect.y + rect.height / 2})"`
        : "";
    svg += `<rect x="${rect.x}" y="${rect.y}" width="${rect.width}" height="${rect.height}" stroke="white" stroke-width="${rect.strokeWidth}" fill="none" opacity="${rect.opacity}" ${transform} />\n    `;
  });

  // Render triangles
  elements.triangles.forEach((triangle, index) => {
    console.log(`Rendering triangle ${index + 1}`);
    const transform =
      triangle.rotation !== 0
        ? `transform="rotate(${triangle.rotation} ${triangle.centerX} ${triangle.centerY})"`
        : "";
    svg += `<polygon points="${triangle.points}" stroke="white" stroke-width="${triangle.strokeWidth}" fill="none" opacity="${triangle.opacity}" ${transform} />\n    `;
  });

  return svg;
}

// Book cover constants
const BOOK_ASPECT_RATIO = 3 / 4; // Width to height ratio (0.75) - standard book proportions
const ARTWORK_AREA_RATIO = 0.75; // Artwork takes up top 75% of cover, bottom 25% for text

// Calculate artwork canvas dimensions from book cover size
function calculateArtworkDimensions(bookWidth: number, bookHeight: number) {
  console.log(
    `Input to calculateArtworkDimensions: bookWidth=${bookWidth}, bookHeight=${bookHeight}`
  );

  // Input validation
  if (
    isNaN(bookWidth) ||
    isNaN(bookHeight) ||
    bookWidth <= 0 ||
    bookHeight <= 0
  ) {
    console.error(`Invalid book dimensions: ${bookWidth}x${bookHeight}`);
    return {
      artworkWidth: 300,
      artworkHeight: 225,
      textAreaHeight: 75,
    };
  }

  // Artwork area is top 75% of the book cover
  const artworkHeight = bookHeight * ARTWORK_AREA_RATIO;
  const artworkWidth = bookWidth; // Full width
  const textAreaHeight = bookHeight - artworkHeight;

  console.log(
    `Calculated dimensions: artworkWidth=${artworkWidth}, artworkHeight=${artworkHeight}, textAreaHeight=${textAreaHeight}`
  );

  return {
    artworkWidth,
    artworkHeight,
    textAreaHeight,
  };
}

// Main function to generate artwork
export interface ArtworkOptions {
  bookWidth?: number;
  bookHeight?: number;
  title?: string;
}

// Main function to generate square artwork SVG
export function generateBookArtwork(
  isbn: string,
  options: { size?: number } = {}
): string {
  const { size = 300 } = options;

  console.log(`\n=== Generating Square Book Artwork ===`);
  console.log(`ISBN: ${isbn}, Size: ${size}x${size}`);

  // Generate artwork elements
  const elements = generateSquareArtwork(isbn, size);

  // Convert elements to SVG
  const elementsHTML = elementsToSVG(elements);

  // Build scalable square SVG (no background - handled separately)
  const finalSVG = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      ${elementsHTML}
    </svg>
  `.trim();

  return finalSVG;
}

// Utility function to generate artwork at different sizes
export function generateBookArtworkSizes(isbn: string) {
  return {
    small: generateBookArtwork(isbn, { size: 100 }),
    medium: generateBookArtwork(isbn, { size: 300 }),
    large: generateBookArtwork(isbn, { size: 500 }),
  };
}

// Export probability constants for external tweaking
export { LINE_PROBABILITIES, SHAPE_PROBABILITIES };
