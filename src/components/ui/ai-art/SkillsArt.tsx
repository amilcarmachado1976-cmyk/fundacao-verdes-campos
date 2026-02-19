"use client";

import React from "react";

/**
 * CleanCodeArt - A digital brutalism visualization of 'Clean Code'.
 * Minimalist, perfectly aligned, high contrast.
 */
export const CleanCodeArt = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#000" />
        <g stroke="#39FF14" strokeWidth="2" fill="none">
            <rect x="25" y="25" width="50" height="50" />
            <line x1="25" y1="40" x2="75" y2="40" />
            <line x1="25" y1="55" x2="75" y2="55" />
            <line x1="25" y1="70" x2="50" y2="70" />
        </g>
        <rect x="60" y="65" width="10" height="10" fill="#FF4F00" />
    </svg>
);

/**
 * VulnerabilityScannerArt - A digital brutalism visualization of 'Security/Vulnerability Scanning'.
 * Focuses on radar-like pulses and sharp detection boxes.
 */
export const VulnerabilityScannerArt = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#000" />
        <circle cx="50" cy="50" r="40" stroke="#39FF14" strokeWidth="0.5" fill="none" opacity="0.3" />
        <g stroke="#FF4F00" strokeWidth="1.5">
            <path d="M 50 10 V 90 M 10 50 H 90" strokeOpacity="0.2" />
            <rect x="60" y="20" width="15" height="15" fill="#FF4F00" fillOpacity="0.2">
                <animate attributeName="opacity" values="0.2;0.8;0.2" dur="1s" repeatCount="indefinite" />
            </rect>
        </g>
        <path d="M 50 50 L 85 15" stroke="#39FF14" strokeWidth="2">
            <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="4s" repeatCount="indefinite" />
        </path>
    </svg>
);

/**
 * PerformanceProfilingArt - A digital brutalism visualization of 'Performance Profiling'.
 * Focuses on bar charts, speed vectors, and efficiency blocks.
 */
export const PerformanceProfilingArt = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#000" />
        <g fill="#39FF14">
            <rect x="10" y="70" width="15" height="20" />
            <rect x="30" y="40" width="15" height="50" />
            <rect x="50" y="60" width="15" height="30" />
            <rect x="70" y="20" width="15" height="70" fill="#FF4F00" />
        </g>
        <path d="M 5 20 L 95 20" stroke="#FF4F00" strokeWidth="1" strokeDasharray="2 1" />
        <polyline points="10,80 30,50 50,70 70,30 90,10" fill="none" stroke="#39FF14" strokeWidth="2" />
    </svg>
);

/**
 * SkillsArt - A container/switcher for skill icons.
 */
export const SkillsArt = ({ type }: { type: "clean-code" | "security" | "performance" }) => {
    switch (type) {
        case "clean-code": return <CleanCodeArt />;
        case "security": return <VulnerabilityScannerArt />;
        case "performance": return <PerformanceProfilingArt />;
        default: return null;
    }
};
