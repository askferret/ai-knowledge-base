import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Shield, Database, Code, Server, ArrowRight, Check } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export function DatabaseConnectionGuide() {
  return (
    <div className="py-12 md:py-20">
      <motion.div 
        className="container mx-auto px-4"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div variants={fadeIn} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500 dark:from-purple-300 dark:to-orange-200">
            Database Connection Guide
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Connect your AI Knowledge Base to PostgreSQL for secure, scalable data storage
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn}>
            <Card className="h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-4">
                  <Database className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-xl">1. Environment Setup</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Add your PostgreSQL connection string to the <code className="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm">.env</code> file:
                </p>
                <div className="mt-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-md overflow-x-auto">
                  <pre className="text-sm text-gray-800 dark:text-gray-200">
                    <code>POSTGRES_URL=postgres://username:password@host:port/database</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeIn}>
            <Card className="h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                  <Code className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">2. Database Schema</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  The project uses Drizzle ORM with the following schema:
                </p>
                <div className="mt-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-md overflow-x-auto">
                  <pre className="text-sm text-gray-800 dark:text-gray-200">
                    <code>{`// Schema already defined in schema.ts
user - Email authentication
chat - Conversation history
chunk - Vector embeddings for RAG`}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={fadeIn}>
            <Card className="h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                  <Server className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl">3. Run Migrations</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-300">
                  Apply the database schema with the migration command:
                </p>
                <div className="mt-4 bg-gray-100 dark:bg-gray-800 p-3 rounded-md overflow-x-auto">
                  <pre className="text-sm text-gray-800 dark:text-gray-200">
                    <code>npm run migrate</code>
                  </pre>
                </div>
                <p className="mt-4 text-gray-600 dark:text-gray-300">
                  This will create all necessary tables in your PostgreSQL database.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeIn} className="mt-12">
          <Card className="border border-gray-200 dark:border-gray-800">
            <CardHeader>
              <CardTitle className="text-xl">Using the Database in Your App</CardTitle>
              <CardDescription>
                Import the database client from app/db.ts to interact with your data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-md overflow-x-auto">
                <pre className="text-sm text-gray-800 dark:text-gray-200">
                  <code>{`// Example: Fetching chat history
import { getChatsByUser } from '@/app/db';

// In your component
const fetchChats = async () => {
  const chats = await getChatsByUser({ email: user.email });
  return chats;
};`}</code>
                </pre>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-4">
              <div className="flex items-start gap-2">
                <div className="mt-1">
                  <Check className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <h4 className="font-medium">Secure by Default</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    All database operations include proper authentication checks
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="mt-1">
                  <Check className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <h4 className="font-medium">Optimized for AI</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Schema designed for efficient storage and retrieval of AI-related data
                  </p>
                </div>
              </div>
            </CardFooter>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}