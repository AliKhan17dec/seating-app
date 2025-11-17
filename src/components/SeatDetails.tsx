/**
 * SeatDetails Component
 * Displays detailed information about the currently focused/clicked seat
 * 
 * Shows:
 * - Section name
 * - Row number
 * - Seat number
 * - Price tier and price
 * - Seat status
 */

"use client";

import React from "react";
import { SeatWithContext } from "@/types/venue";
import { getPriceTierInfo, formatPrice } from "@/utils/calc";

interface SeatDetailsProps {
    seat: SeatWithContext | null;
}

/**
 * Get a human-readable status label
 */
function getStatusLabel(status: string): string {
    switch (status) {
        case "available":
            return "Available";
        case "reserved":
            return "Reserved";
        case "sold":
            return "Sold Out";
        case "held":
            return "On Hold";
        default:
            return "Unknown";
    }
}

/**
 * Get status color for badge
 */
function getStatusColor(status: string): string {
    switch (status) {
        case "available":
            return "bg-green-100 text-green-800";
        case "reserved":
            return "bg-yellow-100 text-yellow-800";
        case "sold":
            return "bg-gray-100 text-gray-800";
        case "held":
            return "bg-blue-100 text-blue-800";
        default:
            return "bg-gray-100 text-gray-800";
    }
}

/**
 * Display seat details when a seat is clicked or focused
 */
export const SeatDetails: React.FC<SeatDetailsProps> = ({ seat }) => {
    if (!seat) {
        return (
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Seat Details</h2>
                <p className="text-gray-500 text-center py-8">
                    Click or focus on a seat to view details
                </p>
            </div>
        );
    }

    const priceTier = getPriceTierInfo(seat.priceTier);
    const statusLabel = getStatusLabel(seat.status);
    const statusColor = getStatusColor(seat.status);

    return (
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Seat Details</h2>

            <div className="space-y-4">
                {/* Section */}
                <div>
                    <dt className="text-sm font-medium text-gray-500">Section</dt>
                    <dd className="mt-1 text-lg font-semibold text-gray-900">
                        {seat.sectionLabel}
                    </dd>
                </div>

                {/* Row */}
                <div>
                    <dt className="text-sm font-medium text-gray-500">Row</dt>
                    <dd className="mt-1 text-lg font-semibold text-gray-900">
                        {seat.rowIndex}
                    </dd>
                </div>

                {/* Seat Number */}
                <div>
                    <dt className="text-sm font-medium text-gray-500">Seat</dt>
                    <dd className="mt-1 text-lg font-semibold text-gray-900">
                        {seat.col}
                    </dd>
                </div>

                {/* Seat ID */}
                <div>
                    <dt className="text-sm font-medium text-gray-500">Seat ID</dt>
                    <dd className="mt-1 text-sm font-mono text-gray-700">{seat.id}</dd>
                </div>

                {/* Price Tier */}
                <div>
                    <dt className="text-sm font-medium text-gray-500">Price Category</dt>
                    <dd className="mt-1 text-lg font-semibold text-gray-900">
                        {priceTier?.label || `Tier ${seat.priceTier}`}
                    </dd>
                    {priceTier && (
                        <dd className="mt-1 text-2xl font-bold text-blue-600">
                            {formatPrice(priceTier.price)}
                        </dd>
                    )}
                </div>

                {/* Status */}
                <div>
                    <dt className="text-sm font-medium text-gray-500 mb-2">Status</dt>
                    <dd>
                        <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}
                        >
                            {statusLabel}
                        </span>
                    </dd>
                </div>
            </div>
        </div>
    );
};
