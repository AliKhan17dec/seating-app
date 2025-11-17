/**
 * Price calculation utilities
 * Maps price tiers to actual dollar amounts
 */

import { PriceTier } from "@/types/venue";

/**
 * Price tier definitions
 * Tier 1 is the lowest price, Tier 5 is the highest
 */
export const PRICE_TIERS: Record<number, PriceTier> = {
    1: { tier: 1, price: 50, label: "Budget" },
    2: { tier: 2, price: 75, label: "Standard" },
    3: { tier: 3, price: 100, label: "Premium" },
    4: { tier: 4, price: 150, label: "VIP" },
    5: { tier: 5, price: 250, label: "Luxury" },
};

/**
 * Get the price for a given tier
 */
export function getPriceForTier(tier: number): number {
    return PRICE_TIERS[tier]?.price || 0;
}

/**
 * Get the price tier information
 */
export function getPriceTierInfo(tier: number): PriceTier | undefined {
    return PRICE_TIERS[tier];
}

/**
 * Calculate the subtotal for selected seats
 */
export function calculateSubtotal(priceTiers: number[]): number {
    return priceTiers.reduce((total, tier) => total + getPriceForTier(tier), 0);
}

/**
 * Format price as currency
 */
export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`;
}
