'use client';
import React, { useState, FormEvent } from 'react';
import GlassWrapperDiv from './ui/glass';

interface SearchInputProps {
    onSubmit: (ticker: string) => void
}

interface Event {
    target: {
        value: string
    }
}

export default function SearchInput({ onSubmit }: SearchInputProps) {
    const [searchTicker, setSearchTicker ] = useState('')

    const handleChange = (event: Event) => {
        setSearchTicker(event.target.value);
    };

    const handleSubmit = (event: FormEvent ) => {
        event.preventDefault();
        onSubmit(searchTicker)
    }

    return (
        <form onSubmit={handleSubmit} className="flex rounded-full border-2 border-white/30 gap-2 w-full hover:border-white/50 transition-all duration-300">
            <input
            type="text"
            placeholder="Search (e.g., AAPL)"
            value={searchTicker}
            onChange={handleChange}
            className="flex-1 bg-transparent border-none outline-none text-white placeholder-white/60 px-4 py-2"
            />
            <button type="submit" className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg">
                Search
            </button>
        </form>     
    );
}