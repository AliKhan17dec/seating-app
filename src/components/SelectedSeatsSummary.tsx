/**
 * SelectedSeatsSummary Component
 * Displays a list of all selected seats and the total price
 * 
 * Features:
 * - Shows up to 8 selected seats
 * - Displays section, row, seat number, and price for each
 * - Calculates and shows subtotal
 * - Allows removing individual seats
 * - Shows how many seats can still be selected
 */

"use client";

import React from "react";
import { SeatWithContext } from "@/types/venue";
import { getPriceForTier, formatPrice, calculateSubtotal } from "@/utils/calc";

interface SelectedSeatsSummaryProps {
    selectedSeats: SeatWithContext[];
    onRemoveSeat: (seat: SeatWithContext) => void;
    onClearAll: () => void;
    maxSeats?: number;
}

/**
 * Summary of selected seats with total price
 */
export const SelectedSeatsSummary: React.FC<SelectedSeatsSummaryProps> = ({
    selectedSeats,
    onRemoveSeat,
    onClearAll,
    maxSeats = 8,
}) => {
    const subtotal = calculateSubtotal(
        selectedSeats.map((seat) => seat.priceTier)
    );
    const remainingSeats = maxSeats - selectedSeats.length;

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">
                    Selected Seats ({selectedSeats.length}/{maxSeats})
                </h2>
                {selectedSeats.length > 0 && (
                    <button
                        onClick={onClearAll}
                        className="text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
                    >
                        Clear All
                    </button>
                )}
            </div>

            {selectedSeats.length === 0 ? (
                <div className="text-center py-8">
                    <p className="text-gray-500 mb-2">No seats selected</p>
                    <p className="text-sm text-gray-400">
                        You can select up to {maxSeats} seats
                    </p>
                </div>
            ) : (
                <>
                    {/* Seat List */}
                    <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                        {selectedSeats.map((seat) => (
                            <div
                                key={seat.id}
                                className="flex items-start justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-gray-900">
                                        {seat.sectionLabel}
                                    </p>
                                    <p className="text-xs text-gray-600">
                                        Row {seat.rowIndex}, Seat {seat.col}
                                    </p>
                                    <p className="text-xs text-gray-500 font-mono">{seat.id}</p>
                                </div>
                                <div className="flex items-center gap-3 ml-4">
                                    <span className="text-sm font-bold text-gray-900">
                                        {formatPrice(getPriceForTier(seat.priceTier))}
                                    </span>
                                    <button
                                        onClick={() => onRemoveSeat(seat)}
                                        className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                                        aria-label={`Remove seat ${seat.id}`}
                                    >
                                        <svg
                                            className="w-5 h-5"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M6 18L18 6M6 6l12 12"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Subtotal */}
                    <div className="border-t border-gray-200 pt-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-lg font-semibold text-gray-900">
                                Subtotal
                            </span>
                            <span className="text-2xl font-bold text-blue-600">
                                {formatPrice(subtotal)}
                            </span>
                        </div>
                        {remainingSeats > 0 && (
                            <p className="text-xs text-gray-500 text-right">
                                {remainingSeats} {remainingSeats === 1 ? "seat" : "seats"}{" "}
                                remaining
                            </p>
                        )}
                        {remainingSeats === 0 && (
                            <p className="text-xs text-amber-600 text-right font-medium">
                                Maximum seats selected
                            </p>
                        )}
                    </div>

                    {/* TODO: Checkout Button (Future Enhancement) */}
                    {/* <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Proceed to Checkout
          </button> */}
                </>
            )}
        </div>
    );
};
