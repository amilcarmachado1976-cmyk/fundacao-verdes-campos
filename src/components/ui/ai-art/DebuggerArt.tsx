"use client";

import React from "react";

/**
 * DebuggerArt - A digital brutalism SVG component representing 'The Debugger'.
 * Focuses on code analysis, fragmentation, and "bug" isolation in signal orange.
 */
export const DebuggerArt = () => {
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-full h-full group transition-all duration-700 ease-in-out hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect width="100%" height="100%" fill="#000" />

            {/* Terminal/Code Blocks */}
            <g fill="none" stroke="#39FF14" strokeWidth="0.8" opacity="0.4">
                <path d="M 20 40 H 180" />
                <path d="M 20 60 H 180" />
                <path d="M 20 80 H 180" />
                <path d="M 20 100 H 180" />
                <path d="M 20 120 H 180" />
                <path d="M 20 140 H 180" />
                <path d="M 20 160 H 180" />
            </g>

            {/* The Bug (Isolated Fragment) */}
            <g>
                <rect
                    x="120" y="85" width="30" height="30"
                    fill="#FF4F00" fillOpacity="0.2"
                    stroke="#FF4F00" strokeWidth="1.5"
                    className="animate-pulse"
                />
                <line x1="110" y1="75" x2="160" y2="125" stroke="#FF4F00" strokeWidth="2" />
                <line x1="160" y1="75" x2="110" y2="125" stroke="#FF4F00" strokeWidth="2" />
            </g>

            {/* Analysis Pointers */}
            <g stroke="#39FF14" strokeWidth="1">
                <path d="M 40 100 L 70 100 L 90 80" fill="none" strokeDasharray="2 2" />
                <circle cx="40" cy="100" r="2" fill="#39FF14" />

                <path d="M 180 150 L 150 150 L 135 120" fill="none" strokeDasharray="3 1" />
            </g>

            {/* Technical Data Brackets */}
            <path d="M 20 40 V 160 M 20 40 H 25 M 20 160 H 25" stroke="#39FF14" strokeWidth="2" />
            <path d="M 180 40 V 160 M 180 40 H 175 M 180 160 H 175" stroke="#39FF14" strokeWidth="2" />
        </svg>
    );
};
