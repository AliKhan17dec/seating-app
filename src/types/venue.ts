/**
 * Type definitions for the venue seating data structure.
 * 
 * DATA STRUCTURE EXPLANATION:
 * 
 * 1. venueId: Unique identifier for the venue
 * 2. name: Display name of the venue (e.g., "Metropolis Arena")
 * 3. map: Defines the SVG drawing area dimensions
 *    - width: 1024px
 *    - height: 768px
 * 
 * 4. sections: Array of seating sections in the venue
 *    - id: Section identifier (e.g., "A", "B")
 *    - label: Display name (e.g., "Lower Bowl A")
 *    - transform: Position and scale transformation
 *      - x, y: Translation coordinates
 *      - scale: Scale factor
 *    - rows: Array of seat rows in this section
 * 
 * 5. rows: Each row within a section
 *    - index: Row number
 *    - seats: Array of individual seats
 * 
 * 6. seats: Individual seat with:
 *    - id: Unique seat identifier (e.g., "A-1-01")
 *    - col: Column number
 *    - x, y: Absolute pixel coordinates (no layout algorithm needed)
 *    - priceTier: Price category (1-5, where 1 is cheapest)
 *    - status: Current seat status
 *      - "available": Can be selected
 *      - "reserved": Temporarily held by another user
 *      - "sold": Already purchased
 *      - "held": On hold (cannot be selected)
 */

/**
 * Seat status types
 */
export type SeatStatus = "available" | "reserved" | "sold" | "held";

/**
 * Individual seat within a row
 * Coordinates (x, y) are absolute positions - no layout calculation required
 */
export interface Seat {
    id: string;              // Unique identifier (e.g., "A-1-01")
    col: number;             // Column number within the row
    x: number;               // Absolute X coordinate in pixels
    y: number;               // Absolute Y coordinate in pixels
    priceTier: number;       // Price tier (1-5, where 1 is lowest price)
    status: SeatStatus;      // Current availability status
}

/**
 * Row of seats within a section
 */
export interface Row {
    index: number;           // Row number
    seats: Seat[];           // Array of seats in this row
}

/**
 * Transformation applied to a section
 * Used to position section groups within the venue map
 */
export interface Transform {
    x: number;               // Horizontal translation
    y: number;               // Vertical translation
    scale: number;           // Scale factor (1 = no scaling)
}

/**
 * Section of the venue (e.g., "Lower Bowl A")
 */
export interface Section {
    id: string;              // Section identifier
    label: string;           // Display name
    transform: Transform;    // Position and scale transformation
    rows: Row[];             // Array of rows in this section
}

/**
 * Map dimensions for the venue SVG canvas
 */
export interface MapDimensions {
    width: number;           // Canvas width in pixels
    height: number;          // Canvas height in pixels
}

/**
 * Complete venue data structure
 * Root object loaded from venue.json
 */
export interface Venue {
    venueId: string;         // Unique venue identifier
    name: string;            // Venue name
    map: MapDimensions;      // SVG canvas dimensions
    sections: Section[];     // Array of seating sections
}

/**
 * Extended seat information with section and row context
 * Used for displaying seat details to the user
 */
export interface SeatWithContext extends Seat {
    sectionId: string;       // Section identifier (e.g., "A")
    sectionLabel: string;    // Section display name (e.g., "Lower Bowl A")
    rowIndex: number;        // Row number
}

/**
 * Price tier information
 * Maps price tiers to actual prices
 */
export interface PriceTier {
    tier: number;            // Tier number (1-5)
    price: number;           // Price in dollars
    label: string;           // Display label (e.g., "Premium", "Standard")
}
