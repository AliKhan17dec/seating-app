/**
 * Seat Component
 * Renders an individual seat as an SVG circle
 * 
 * PERFORMANCE OPTIMIZATIONS:
 * - Uses React.memo to prevent unnecessary re-renders
 * - Only re-renders when seat selection state or focus changes
 * - Stable event handlers to avoid re-creating functions
 * - Critical for smooth performance with 15,000+ seats
 * 
 * ACCESSIBILITY:
 * - Full keyboard navigation support (Tab, Enter, Space)
 * - aria-label with complete seat information
 * - Visible focus outline
 * - Role and state attributes
 */

"use client";

import React, { memo, useCallback, KeyboardEvent } from "react";
import { SeatWithContext } from "@/types/venue";

interface SeatProps {
    seat: SeatWithContext;
    isSelected: boolean;
    canSelect: boolean;
    onSeatClick: (seat: SeatWithContext) => void;
    onSeatFocus: (seat: SeatWithContext) => void;
}

/**
 * Get the color for a seat based on its status and selection state
 */
function getSeatColor(
    status: string,
    isSelected: boolean
): { fill: string; stroke: string } {
    if (isSelected) {
        return { fill: "#3b82f6", stroke: "#1e40af" }; // Blue for selected
    }

    switch (status) {
        case "available":
            return { fill: "#10b981", stroke: "#059669" }; // Green
        case "reserved":
            return { fill: "#eab308", stroke: "#ca8a04" }; // Yellow
        case "sold":
            return { fill: "#6b7280", stroke: "#4b5563" }; // Gray
        case "held":
            return { fill: "#3b82f6", stroke: "#1e40af" }; // Blue
        default:
            return { fill: "#9ca3af", stroke: "#6b7280" }; // Default gray
    }
}

/**
 * Individual seat component
 * Memoized to prevent unnecessary re-renders for performance
 */
const SeatComponent: React.FC<SeatProps> = ({
    seat,
    isSelected,
    canSelect,
    onSeatClick,
    onSeatFocus,
}) => {
    const { fill, stroke } = getSeatColor(seat.status, isSelected);
    const isAvailable = seat.status === "available";
    // A seat is clickable if it's available
    const isClickable = isAvailable;
    // A seat is disabled if it's not available, OR if we're at the limit and it's not selected
    const isDisabled = !isAvailable || (!canSelect && !isSelected);

    /**
     * Handle seat click
     * The useSeatSelection hook handles all the business logic
     */
    const handleClick = useCallback(() => {
        if (seat.status === "available") {
            onSeatClick(seat);
        }
    }, [seat, onSeatClick]);

    /**
     * Handle keyboard interaction
     * Enter or Space to select
     */
    const handleKeyDown = useCallback(
        (e: KeyboardEvent<SVGCircleElement>) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleClick();
            }
        },
        [handleClick]
    );

    /**
     * Handle focus for displaying seat details
     */
    const handleFocus = useCallback(() => {
        onSeatFocus(seat);
    }, [onSeatFocus, seat]);

    /**
     * Create accessible label
     */
    const ariaLabel = `Section ${seat.sectionLabel}, Row ${seat.rowIndex}, Seat ${seat.col}, Price Tier ${seat.priceTier}, ${seat.status}${isSelected ? ", selected" : ""}`;

    return (
        <circle
            cx={seat.x}
            cy={seat.y}
            r={10}
            fill={fill}
            stroke={stroke}
            strokeWidth={2}
            opacity={isDisabled ? 0.5 : 1}
            className={`
        transition-all duration-200
        ${isClickable && !isDisabled ? "cursor-pointer hover:opacity-80" : "cursor-not-allowed"}
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
      `}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            tabIndex={isClickable ? 0 : -1}
            role="button"
            aria-label={ariaLabel}
            aria-pressed={isSelected}
            aria-disabled={isDisabled}
        />
    );
};

/**
 * Memoized seat component
 * Only re-renders when props actually change
 * Critical for performance with thousands of seats
 */
export const Seat = memo(
    SeatComponent,
    (prevProps, nextProps) => {
        // Custom comparison function
        // Only re-render if these specific props change
        return (
            prevProps.seat.id === nextProps.seat.id &&
            prevProps.seat.status === nextProps.seat.status &&
            prevProps.isSelected === nextProps.isSelected &&
            prevProps.canSelect === nextProps.canSelect
        );
    }
);

Seat.displayName = "Seat";
