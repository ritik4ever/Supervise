'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Shield, Menu, X } from 'lucide-react'
import Button from '../ui/Button'

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <Shield className="h-8 w-8 text-primary-600" />
                        <span className="text-xl font-bold text-gray-900">Supervise</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Dashboard
                        </Link>
                        <Link href="/create" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Create Vault
                        </Link>
                        <Link href="/claim" className="text-gray-600 hover:text-gray-900 transition-colors">
                            Claim Data
                        </Link>
                    </nav>

                    {/* Connect Button */}
                    <div className="hidden md:block">
                        <Button variant="primary">
                            Connect Wallet
                        </Button>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <X className="h-6 w-6 text-gray-600" />
                        ) : (
                            <Menu className="h-6 w-6 text-gray-600" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4">
                            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition-colors">
                                Dashboard
                            </Link>
                            <Link href="/create" className="text-gray-600 hover:text-gray-900 transition-colors">
                                Create Vault
                            </Link>
                            <Link href="/claim" className="text-gray-600 hover:text-gray-900 transition-colors">
                                Claim Data
                            </Link>
                            <Button variant="primary" className="w-full">
                                Connect Wallet
                            </Button>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    )
}