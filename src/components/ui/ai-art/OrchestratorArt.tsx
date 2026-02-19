"use client";

import React from "react";

/**
 * OrchestratorArt - A digital brutalism SVG component representing 'The Orchestrator'.
 * Uses sharp lines, connection nodes, and fragmented geometry.
 */
export const OrchestratorArt = () => {
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-full h-full group transition-all duration-700 ease-in-out hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <filter id="glitch-orchestrator">
                    <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
                </filter>
            </defs>

            {/* Background Layer */}
            <rect width="100%" height="100%" fill="#000" />

            {/* Central Node */}
            <rect
                x="80" y="80" width="40" height="40"
                fill="none"
                stroke="#FF4F00"
                strokeWidth="1.5"
                className="animate-pulse"
            />
            <rect
                x="85" y="85" width="30" height="30"
                fill="#FF4F00"
                fillOpacity="0.2"
            />

            {/* Connection Lines (Orchestration) */}
            <g stroke="#39FF14" strokeWidth="0.8" opacity="0.6">
                <line x1="100" y1="80" x2="100" y2="20" strokeDasharray="4 2" />
                <line x1="100" y1="120" x2="100" y2="180" strokeDasharray="4 2" />
                <line x1="120" y1="100" x2="180" y2="100" strokeDasharray="4 2" />
                <line x1="80" y1="100" x2="20" y2="100" strokeDasharray="4 2" />

                <path d="M100 80 L160 30" strokeDasharray="2 2" className="animate-[dash_10s_linear_infinite]" />
                <path d="M100 120 L40 170" strokeDasharray="2 2" />
            </g>

            {/* Peripheral Fragments */}
            <rect x="155" y="25" width="10" height="10" fill="none" stroke="#FF4F00" strokeWidth="1" />
            <rect x="35" y="165" width="12" height="12" fill="none" stroke="#39FF14" strokeWidth="1" />
            <polygon points="175,95 185,100 175,105" fill="#39FF14" />
            <polygon points="25,95 15,100 25,105" fill="#FF4F00" />

            {/* Glitch Overlay (SVG Filter usage) */}
            <rect
                width="100%" height="100%"
                fill="none"
                filter="url(#glitch-orchestrator)"
                opacity="0.1"
                className="pointer-events-none"
            />
        </svg>
    );
};
