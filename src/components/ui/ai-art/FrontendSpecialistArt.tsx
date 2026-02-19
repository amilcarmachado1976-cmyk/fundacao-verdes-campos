"use client";

import React from "react";

/**
 * FrontendSpecialistArt - A digital brutalism SVG component representing 'The Frontend Specialist'.
 * Focuses on UI fragments, layout boxes, and typography strokes.
 */
export const FrontendSpecialistArt = () => {
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-full h-full group transition-all duration-700 ease-in-out hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect width="100%" height="100%" fill="#000" />

            {/* UI Fragments */}
            <g stroke="#FF4F00" fill="none" strokeWidth="1.5">
                <rect x="20" y="20" width="100" height="20" rx="0" strokeOpacity="0.8" />
                <rect x="20" y="50" width="30" height="130" strokeOpacity="0.5" />
                <rect x="60" y="50" width="120" height="80" strokeOpacity="0.9" fill="#FF4F00" fillOpacity="0.1" />
                <rect x="60" y="140" width="55" height="40" />
                <rect x="125" y="140" width="55" height="40" stroke="#39FF14" strokeWidth="1" />
            </g>

            {/* Luminous Signals (Micro-interactions) */}
            <g fill="#39FF14">
                <circle cx="30" cy="30" r="2" />
                <circle cx="45" cy="30" r="2" />
                <circle cx="60" cy="30" r="2" />

                <rect x="65" y="55" width="20" height="4" opacity="0.7" />
                <rect x="65" y="65" width="40" height="2" opacity="0.4" />
            </g>

            {/* Dynamic Cursor / Anchor */}
            <path
                d="M 120 180 L 140 160 L 145 165 Z"
                fill="#39FF14"
                className="animate-pulse"
            />

            {/* Floating Geometry */}
            <g stroke="#39FF14" strokeWidth="0.5" strokeOpacity="0.3">
                <circle cx="160" cy="40" r="30" fill="none" />
                <line x1="160" y1="10" x2="160" y2="70" />
                <line x1="130" y1="40" x2="190" y2="40" />
            </g>
        </svg>
    );
};
