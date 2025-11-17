/**
 * useSeatSelection hook
 * Manages seat selection logic with localStorage persistence
 * Enforces the 8-seat maximum selection limit
 */

"use client";

import { useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { SeatWithContext } from "@/types/venue";

const MAX_SEATS = 8;

interface UseSeatSelectionReturn {
    selectedSeats: string[];                    // Array of selected seat IDs
    isSelected: (seatId: string) => boolean;    // Check if a seat is selected
    canSelect: boolean;                         // Whether more seats can be selected
    toggleSeat: (seat: SeatWithContext) => void; // Toggle seat selection
    clearSelection: () => void;                 // Clear all selections
    selectedSeatsWithContext: SeatWithContext[];// Full seat data for selected seats
}

/**
 * Custom hook for managing seat selection
 * Persists selection to localStorage
 * Enforces maximum 8 seats selection
 */
export function useSeatSelection(
    allSeats: SeatWithContext[]
): UseSeatSelectionReturn {
    // Use localStorage to persist selection across page reloads
    const [selectedSeats, setSelectedSeats] = useLocalStorage<string[]>(
        "selectedSeats",
        []
    );

    /**
     * Check if a seat is currently selected
     */
    const isSelected = useCallback(
        (seatId: string): boolean => {
            return selectedSeats.includes(seatId);
        },
        [selectedSeats]
    );

    /**
     * Check if more seats can be selected (max 8)
     */
    const canSelect = useMemo(() => {
        return selectedSeats.length < MAX_SEATS;
    }, [selectedSeats.length]);

    /**
     * Toggle seat selection
     * - If seat is selected, remove it
     * - If seat is not selected and under limit, add it
     * - Cannot select sold/reserved/held seats
     */
    const toggleSeat = useCallback(
        (seat: SeatWithContext) => {
            // Cannot select non-available seats
            if (seat.status !== "available") {
                return;
            }

            setSelectedSeats((prev) => {
                const isCurrentlySelected = prev.includes(seat.id);

                if (isCurrentlySelected) {
                    // Deselect the seat
                    return prev.filter((id) => id !== seat.id);
                } else {
                    // Select the seat if under the limit
                    if (prev.length < MAX_SEATS) {
                        return [...prev, seat.id];
                    }
                    return prev;
                }
            });
        },
        [setSelectedSeats]
    );

    /**
     * Clear all seat selections
     */
    const clearSelection = useCallback(() => {
        setSelectedSeats([]);
    }, [setSelectedSeats]);

    /**
     * Get full seat data for selected seats
     * Memoized to avoid recalculating on every render
     */
    const selectedSeatsWithContext = useMemo(() => {
        return allSeats.filter((seat) => selectedSeats.includes(seat.id));
    }, [allSeats, selectedSeats]);

    return {
        selectedSeats,
        isSelected,
        canSelect,
        toggleSeat,
        clearSelection,
        selectedSeatsWithContext,
    };
}
