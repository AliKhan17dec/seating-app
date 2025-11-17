/**
 * Coordinate transformation utilities
 * Applies section transforms to seat coordinates
 */

import { Transform } from "@/types/venue";

/**
 * Apply a transformation to a coordinate point
 * Coordinates in venue.json are absolute, but sections have transforms
 * that need to be applied to position them correctly
 * 
 * @param x - Original x coordinate
 * @param y - Original y coordinate
 * @param transform - Transform object with x, y, scale
 * @returns Transformed coordinates
 */
export function applyTransform(
    x: number,
    y: number,
    transform: Transform
): { x: number; y: number } {
    return {
        x: x * transform.scale + transform.x,
        y: y * transform.scale + transform.y,
    };
}

/**
 * Calculate the viewBox for an SVG element
 */
export function calculateViewBox(
    width: number,
    height: number,
    padding: number = 20
): string {
    return `${-padding} ${-padding} ${width + padding * 2} ${height + padding * 2}`;
}
