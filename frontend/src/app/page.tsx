import Link from 'next/link'
import { Shield, Lock, Users, Clock } from 'lucide-react'
import Header from '../components/layout/Header'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary-50 to-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold text-gray-900 mb-6">
                            Secure Your Digital Legacy
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Store important documents, photos, and data that automatically become
                            accessible to your loved ones when needed. Private, secure, and decentralized.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/dashboard">
                                <Button size="lg" className="w-full sm:w-auto">
                                    Get Started
                                </Button>
                            </Link>
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            How Supervise Works
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Built on cutting-edge blockchain technology for maximum security and privacy
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <Card className="text-center">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Shield className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Identity Verification
                            </h3>
                            <p className="text-gray-600">
                                Zero-knowledge proofs ensure only verified humans can access your data
                            </p>
                        </Card>

                        <Card className="text-center">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Lock className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Encrypted Storage
                            </h3>
                            <p className="text-gray-600">
                                Files encrypted before upload to decentralized storage network
                            </p>
                        </Card>

                        <Card className="text-center">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Clock className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Time-Based Release
                            </h3>
                            <p className="text-gray-600">
                                Automatic release after configurable time period without check-ins
                            </p>
                        </Card>

                        <Card className="text-center">
                            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Users className="h-6 w-6 text-primary-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                Trusted Recipients
                            </h3>
                            <p className="text-gray-600">
                                Designate multiple verified recipients for your important data
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-primary-600 py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Ready to Secure Your Digital Legacy?
                    </h2>
                    <p className="text-xl text-primary-100 mb-8">
                        Join thousands who trust Supervise with their most important data
                    </p>
                    <Link href="/dashboard">
                        <Button variant="secondary" size="lg">
                            Start Your First Vault
                        </Button>
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-center space-x-2 mb-8">
                        <Shield className="h-8 w-8 text-primary-400" />
                        <span className="text-xl font-bold text-white">Supervise</span>
                    </div>
                    <p className="text-center text-gray-400">
                        © 2024 Supervise. Built for ETHGlobal New Delhi.
                    </p>
                </div>
            </footer>
        </div>
    )
}