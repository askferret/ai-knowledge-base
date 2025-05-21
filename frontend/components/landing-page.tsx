import React from 'react';
import { motion } from 'framer-motion';
import { DatabaseConnectionGuide } from '@/components/database-connection-guide';
import { Features } from '@/components/features';
import { HeroSection } from '@/components/hero-section';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
      <HeroSection 
        title="AI Knowledge Base"
        subtitle={{
          regular: "Build intelligent applications with ",
          gradient: "your own data",
        }}
        description="Create, manage, and query your own AI-powered knowledge base. Connect to your database, upload documents, and get instant answers."
        ctaText="Get Started"
        ctaHref="/login"
        bottomImage={{
          light: "https://source.unsplash.com/random/1200x800?dashboard,ai,light",
          dark: "https://source.unsplash.com/random/1200x800?dashboard,ai,dark",
        }}
      />
      
      <Features />
      
      <DatabaseConnectionGuide />
    </div>
  );
}