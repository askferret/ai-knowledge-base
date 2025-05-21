import { Card, CardContent } from '@/components/ui/card'
import { Shield, Users, Database, FileText, Search, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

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

export function Features() {
    return (
        <section className="bg-gray-50 py-16 md:py-32 dark:bg-transparent">
            <div className="mx-auto max-w-3xl lg:max-w-5xl px-6">
                <motion.div 
                    className="text-center mb-16"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeIn}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Everything you need to build and manage your AI knowledge base
                    </p>
                </motion.div>
                
                <motion.div 
                    className="relative"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <motion.div variants={fadeIn}>
                            <Card className="relative flex overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="relative m-auto w-full pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 mb-4">
                                            <Database className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">Database Integration</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Connect to PostgreSQL for secure, scalable data storage with built-in authentication
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        
                        <motion.div variants={fadeIn}>
                            <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 mb-4">
                                            <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">Document Processing</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Upload and process documents with automatic chunking and embedding generation
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        
                        <motion.div variants={fadeIn}>
                            <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 mb-4">
                                            <Search className="w-6 h-6 text-green-600 dark:text-green-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">AI-Powered Search</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Find information instantly with semantic search and AI-generated responses
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        
                        <motion.div variants={fadeIn}>
                            <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 mb-4">
                                            <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">Secure Authentication</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Built-in user authentication and authorization with NextAuth
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        
                        <motion.div variants={fadeIn}>
                            <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-100 dark:bg-pink-900/30 mb-4">
                                            <Users className="w-6 h-6 text-pink-600 dark:text-pink-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">Multi-User Support</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Support for multiple users with individual chat histories and document access
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        
                        <motion.div variants={fadeIn}>
                            <Card className="relative overflow-hidden h-full transition-all duration-300 hover:shadow-lg border border-gray-200 dark:border-gray-800">
                                <CardContent className="pt-6">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 mb-4">
                                            <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold">Fast Performance</h3>
                                        <p className="mt-2 text-gray-600 dark:text-gray-300">
                                            Optimized for speed with Next.js, React Server Components, and efficient database queries
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}