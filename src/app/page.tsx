/**
 * Home Page - Interactive Event Seating Map
 * Main application page that orchestrates all components
 * 
 * LAYOUT:
 * - Desktop: Side-by-side layout (map on left, details on right)
 * - Mobile: Stacked vertical layout
 * 
 * STATE MANAGEMENT:
 * - Loads venue data from /public/venue.json
 * - Manages seat selection with localStorage persistence
 * - Tracks focused seat for detail display
 */

"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Venue, SeatWithContext } from "@/types/venue";
import { SeatingMap } from "@/components/SeatingMap";
import { SeatDetails } from "@/components/SeatDetails";
import { SelectedSeatsSummary } from "@/components/SelectedSeatsSummary";
import { useSeatSelection } from "@/hooks/useSeatSelection";

export default function Home() {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [focusedSeat, setFocusedSeat] = useState<SeatWithContext | null>(null);

  /**
   * Flatten all seats with context for the selection hook
   * Memoized to maintain stable reference
   */
  const allSeatsWithContext: SeatWithContext[] = useMemo(
    () =>
      venue
        ? venue.sections.flatMap((section) =>
          section.rows.flatMap((row) =>
            row.seats.map((seat) => ({
              ...seat,
              sectionId: section.id,
              sectionLabel: section.label,
              rowIndex: row.index,
            }))
          )
        )
        : [],
    [venue]
  );

  /**
   * Initialize seat selection hook
   */
  const {
    selectedSeats,
    canSelect,
    toggleSeat,
    clearSelection,
    selectedSeatsWithContext,
  } = useSeatSelection(allSeatsWithContext);

  /**
   * Load venue data on mount
   */
  useEffect(() => {
    const loadVenue = async () => {
      try {
        setLoading(true);
        const response = await fetch("/venue.json");
        if (!response.ok) {
          throw new Error("Failed to load venue data");
        }
        const data: Venue = await response.json();
        setVenue(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    loadVenue();
  }, []);

  /**
   * Handle seat click
   */
  const handleSeatClick = useCallback(
    (seat: SeatWithContext) => {
      toggleSeat(seat);
      setFocusedSeat(seat);
    },
    [toggleSeat]
  );

  /**
   * Handle seat focus (for keyboard navigation)
   */
  const handleSeatFocus = useCallback((seat: SeatWithContext) => {
    setFocusedSeat(seat);
  }, []);

  /**
   * Loading state
   */
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading venue...</p>
        </div>
      </div>
    );
  }

  /**
   * Error state
   */
  if (error || !venue) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-700">{error || "Failed to load venue data"}</p>
        </div>
      </div>
    );
  }

  /**
   * Main application
   */
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Interactive Event Seating Map
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Select up to 8 seats for your event
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Seating Map (takes 2 columns on desktop) */}
          <div className="lg:col-span-2">
            <SeatingMap
              venue={venue}
              selectedSeats={selectedSeats}
              canSelect={canSelect}
              onSeatClick={handleSeatClick}
              onSeatFocus={handleSeatFocus}
            />
          </div>

          {/* Right Column - Seat Details & Summary (stacks on mobile) */}
          <div className="space-y-6">
            {/* Seat Details */}
            <SeatDetails seat={focusedSeat} />

            {/* Selected Seats Summary */}
            <SelectedSeatsSummary
              selectedSeats={selectedSeatsWithContext}
              onRemoveSeat={toggleSeat}
              onClearAll={clearSelection}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Built with Next.js 14, TypeScript, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
