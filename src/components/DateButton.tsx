"use client";

import { useState } from "react";

export default function DateButton() {
    const [buttonText, setButtonText] = useState("Get Date");
    const [isLoading, setIsLoading] = useState(false);

    const fetchDate = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(
                "https://us-central1-gen-lang-client-0401240584.cloudfunctions.net/time-api"
            );
            if (!response.ok) {
                throw new Error("Failed to fetch date");
            }
            const data = await response.json();
            // Format the date for better readability, or display raw ISO
            const date = new Date(data.timestamp);
            setButtonText(date.toLocaleString());
        } catch (error) {
            console.error("Error fetching date:", error);
            setButtonText("Error fetching date");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="mt-8 flex justify-center">
            <button
                onClick={fetchDate}
                disabled={isLoading}
                className="rounded-full bg-secondary px-8 py-3 text-sm font-semibold text-secondary-foreground shadow-sm hover:bg-secondary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? "Loading..." : buttonText}
            </button>
        </div>
    );
}
