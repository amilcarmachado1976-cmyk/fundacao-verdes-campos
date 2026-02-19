"use client";

import React from "react";

/**
 * ProjectPlannerArt - A digital brutalism SVG component representing 'The Project Planner'.
 * Focuses on blueprints, layered grids, and acid-green execution lines.
 */
export const ProjectPlannerArt = () => {
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-full h-full group transition-all duration-700 ease-in-out hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Background */}
            <rect width="100%" height="100%" fill="#000" />

            {/* Blueprint Grid */}
            <defs>
                <pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#39FF14" strokeWidth="0.1" opacity="0.3" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />

            {/* Abstract Blueprint Fragments */}
            <g stroke="#39FF14" strokeWidth="1" fill="none" opacity="0.8">
                <rect x="30" y="40" width="140" height="120" strokeOpacity="0.5" />
                <rect x="40" y="50" width="60" height="40" strokeDasharray="5 3" />
                <rect x="110" y="50" width="50" height="90" fill="#FF4F00" fillOpacity="0.05" />
                <rect x="40" y="100" width="60" height="50" />
            </g>

            {/* Execution Path (The Plan) */}
            <g stroke="#FF4F00" strokeWidth="2">
                <path
                    d="M 50 160 L 50 130 L 130 130 L 130 70 L 160 70"
                    fill="none"
                    strokeDasharray="4 2"
                    className="animate-[dash_15s_linear_infinite]"
                />
                <circle cx="50" cy="160" r="3" fill="#FF4F00" />
                <circle cx="160" cy="70" r="4" fill="none" stroke="#FF4F00" strokeWidth="1">
                    <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
                </circle>
            </g>

            {/* Scattered Technical Info Blobs */}
            <g fill="#39FF14" fontSize="6" fontFamily="monospace" opacity="0.6">
                <text x="35" y="35">P-01_ROOT</text>
                <text x="140" y="175">v1.2.4_PLAN</text>
            </g>
        </svg>
    );
};
