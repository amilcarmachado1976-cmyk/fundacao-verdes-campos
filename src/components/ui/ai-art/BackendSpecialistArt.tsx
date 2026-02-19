"use client";

import React from "react";

/**
 * BackendSpecialistArt - A digital brutalism SVG component representing 'The Backend Specialist'.
 * Focuses on data pipelines, nodes, and structural stability.
 */
export const BackendSpecialistArt = () => {
    return (
        <svg
            viewBox="0 0 200 200"
            className="w-full h-full group transition-all duration-700 ease-in-out hover:scale-105"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect width="100%" height="100%" fill="#000" />

            {/* Data Pipes */}
            <g fill="none" stroke="#39FF14" strokeWidth="4" strokeOpacity="0.2">
                <path d="M 50 0 V 200" />
                <path d="M 150 0 V 200" />
            </g>

            {/* Logic Nodes */}
            <g fill="none" stroke="#FF4F00" strokeWidth="2">
                <rect x="40" y="40" width="20" height="20" fill="#FF4F00" fillOpacity="0.1" />
                <rect x="140" y="140" width="20" height="20" fill="#FF4F00" fillOpacity="0.1" />
                <rect x="90" y="90" width="20" height="20" stroke="#39FF14" />
            </g>

            {/* Connecting Arcs */}
            <path d="M 60 50 Q 100 50 100 90" stroke="#FF4F00" fill="none" strokeDasharray="2 2" />
            <path d="M 140 150 Q 100 150 100 110" stroke="#FF4F00" fill="none" strokeDasharray="2 2" />

            {/* Flux Indicators */}
            <g fill="#39FF14">
                <circle cx="50" cy="80" r="3" className="animate-bounce" />
                <circle cx="150" cy="120" r="3" className="animate-bounce" style={{ animationDelay: '0.5s' }} />
            </g>

            {/* Bruntalist Structure */}
            <rect x="85" y="85" width="30" height="30" stroke="#39FF14" strokeWidth="0.5" fill="none" />
            <rect x="75" y="75" width="50" height="50" stroke="#39FF14" strokeWidth="0.2" fill="none" />
        </svg>
    );
};
