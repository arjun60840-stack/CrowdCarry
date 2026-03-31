"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Package,
  Train,
  MapPin,
  Shield,
  IndianRupee,
  Clock,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="absolute top-20 -left-20 h-60 w-60 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="absolute bottom-20 right-1/4 h-40 w-40 rounded-full bg-teal-400/10 blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-7xl w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <Badge className="mb-6 px-4 py-1.5 text-sm" variant="default">
                <Train className="h-3.5 w-3.5 mr-1.5" />
                🇮🇳 India&apos;s #1 P2P Delivery Platform
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                Turn Your Next{" "}
                <span className="bg-gradient-to-r from-teal-600 to-teal-400 bg-clip-text text-transparent">
                  Trip
                </span>{" "}
                Into{" "}
                <span className="bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">
                  Extra Income
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0">
                Traveling Delhi → Jaipur → Agra? Carry packages along your route
                and earn ₹500–₹2000 per trip. Safe, verified & instant payouts
                via UPI.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link href="/trips/new">
                  <Button size="lg" className="w-full sm:w-auto text-base gap-2">
                    <Train className="h-5 w-5" />
                    Get Started as Traveler
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/packages/new">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full sm:w-auto text-base gap-2"
                  >
                    <Package className="h-5 w-5" />
                    Send a Package
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1.5">
                  <Shield className="h-4 w-4 text-teal-600" />
                  Aadhaar verified
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-orange-500" />
                  4.9★ average
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-teal-600" />
                  10K+ users
                </div>
              </div>
            </motion.div>

            {/* Right — hero visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal-500/20 to-orange-500/20 p-8">
                {/* Route visualization */}
                <div className="bg-white/90 dark:bg-gray-900/90 rounded-2xl p-6 shadow-xl backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-3 w-3 rounded-full bg-teal-500 animate-pulse-soft" />
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Live Route</span>
                    <Badge variant="success" className="ml-auto">Active</Badge>
                  </div>

                  {/* Route stops */}
                  <div className="space-y-4">
                    {[
                      { city: "New Delhi", time: "06:00 AM", status: "Departed" },
                      { city: "Jaipur", time: "11:30 AM", status: "In Transit" },
                      { city: "Agra", time: "03:15 PM", status: "Upcoming" },
                    ].map((stop, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="relative flex flex-col items-center">
                          <div
                            className={`h-4 w-4 rounded-full border-2 ${
                              i === 0
                                ? "bg-teal-500 border-teal-500"
                                : i === 1
                                ? "bg-orange-500 border-orange-500 animate-pulse-soft"
                                : "bg-gray-300 border-gray-300 dark:bg-gray-600 dark:border-gray-600"
                            }`}
                          />
                          {i < 2 && (
                            <div className="w-0.5 h-8 bg-gray-200 dark:bg-gray-700 mt-1" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-800 dark:text-gray-200">{stop.city}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{stop.time}</p>
                        </div>
                        <Badge
                          variant={
                            stop.status === "Departed"
                              ? "default"
                              : stop.status === "In Transit"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {stop.status}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {/* Package card */}
                  <div className="mt-6 rounded-xl bg-gradient-to-r from-teal-50 to-orange-50 dark:from-teal-900/20 dark:to-orange-900/20 p-4 border border-teal-100 dark:border-teal-800/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">📦 Package #DEL-1234</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Handloom Sarees — 3 kg</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-teal-700 dark:text-teal-400">₹450</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Earnings</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute top-4 right-4 animate-float">
                  <div className="bg-white dark:bg-gray-800 rounded-xl px-3 py-2 shadow-lg text-sm font-medium flex items-center gap-1.5">
                    <Shield className="h-4 w-4 text-green-500" />
                    Trust Score: 94
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 animate-float" style={{ animationDelay: "1.5s" }}>
                  <div className="bg-white dark:bg-gray-800 rounded-xl px-3 py-2 shadow-lg text-sm font-medium flex items-center gap-1.5">
                    <IndianRupee className="h-4 w-4 text-orange-500" />
                    +₹12,500 earned
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-gray-200/50 bg-white/50 dark:border-gray-800/50 dark:bg-gray-900/50 backdrop-blur-sm py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Active Travelers", value: "10,000+", icon: Users },
              { label: "Packages Delivered", value: "50,000+", icon: Package },
              { label: "Cities Connected", value: "25+", icon: MapPin },
              { label: "Total Earnings", value: "₹2.5 Cr+", icon: IndianRupee },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-1"
                >
                  <Icon className="h-5 w-5 mx-auto text-teal-600 dark:text-teal-400" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge variant="secondary" className="mb-4">Why CrowdCarry?</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              The{" "}
              <span className="text-gradient">Smarter Way</span>{" "}
              to Send & Deliver
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Skip expensive courier services. Use the power of everyday travelers
              to move packages faster, cheaper, and more personally.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: IndianRupee,
                title: "Save up to 60%",
                desc: "Cheaper than courier services. Pay only ₹100-200/kg for intercity deliveries.",
                color: "text-orange-500",
                bg: "bg-orange-50 dark:bg-orange-900/20",
              },
              {
                icon: Zap,
                title: "Same-Day Delivery",
                desc: "No waiting 3-5 days. Packages travel with real people on real trains.",
                color: "text-teal-500",
                bg: "bg-teal-50 dark:bg-teal-900/20",
              },
              {
                icon: Shield,
                title: "Aadhaar Verified",
                desc: "Every user is identity-verified. AI Trust Scores ensure safety.",
                color: "text-green-500",
                bg: "bg-green-50 dark:bg-green-900/20",
              },
              {
                icon: TrendingUp,
                title: "Earn ₹500-2000/trip",
                desc: "Travelers monetize empty luggage space. Instant UPI payouts.",
                color: "text-purple-500",
                bg: "bg-purple-50 dark:bg-purple-900/20",
              },
            ].map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <motion.div key={i} variants={fadeUp}>
                  <Card className="h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                    <CardContent className="p-6">
                      <div
                        className={`w-12 h-12 rounded-xl ${benefit.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className={`h-6 w-6 ${benefit.color}`} />
                      </div>
                      <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {benefit.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gradient-to-b from-teal-50/50 to-transparent dark:from-teal-900/10">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge className="mb-4">4 Simple Steps</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              How <span className="text-gradient">CrowdCarry</span> Works
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Post Your Trip or Package",
                desc: "Travelers post upcoming journeys. Senders post what they need delivered.",
                icon: Package,
              },
              {
                step: "02",
                title: "Smart Match",
                desc: "Our AI matches the best traveler-package pairs based on route, timing & trust.",
                icon: Zap,
              },
              {
                step: "03",
                title: "Secure Handover with OTP",
                desc: "Meet at the station, verify via OTP, and hand over the package securely.",
                icon: Shield,
              },
              {
                step: "04",
                title: "Deliver & Get Paid",
                desc: "Package delivered. Traveler gets instant UPI payout. Both rate each other.",
                icon: IndianRupee,
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative text-center group"
                >
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-500/25 group-hover:shadow-teal-500/40 transition-shadow">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full h-7 w-7 flex items-center justify-center shadow-md">
                    {item.step}
                  </span>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge variant="secondary" className="mb-4">🚂 Popular Routes</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Top <span className="text-gradient">Delivery Routes</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                from: "Delhi",
                to: "Jaipur",
                train: "Rajdhani Express",
                time: "4.5 hrs",
                price: "₹150/kg",
                travelers: 48,
              },
              {
                from: "Delhi",
                to: "Agra",
                train: "Gatimaan Express",
                time: "1.5 hrs",
                price: "₹120/kg",
                travelers: 35,
              },
              {
                from: "Jaipur",
                to: "Delhi",
                train: "Shatabdi Express",
                time: "5 hrs",
                price: "₹200/kg",
                travelers: 41,
              },
              {
                from: "Mumbai",
                to: "Pune",
                train: "Deccan Queen",
                time: "3 hrs",
                price: "₹130/kg",
                travelers: 62,
              },
              {
                from: "Bangalore",
                to: "Chennai",
                train: "Shatabdi Express",
                time: "5 hrs",
                price: "₹180/kg",
                travelers: 38,
              },
              {
                from: "Delhi",
                to: "Lucknow",
                train: "Tejas Express",
                time: "6 hrs",
                price: "₹170/kg",
                travelers: 29,
              },
            ].map((route, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-teal-600" />
                        <span className="font-bold">{route.from}</span>
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                        <span className="font-bold">{route.to}</span>
                      </div>
                      <Badge variant="outline">{route.time}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                      <Train className="h-3.5 w-3.5" />
                      {route.train}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-teal-700 dark:text-teal-400">
                        {route.price}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {route.travelers} travelers
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gradient-to-b from-orange-50/30 to-transparent dark:from-orange-900/5">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge variant="secondary" className="mb-4">💬 Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Loved by <span className="text-gradient">Thousands</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Rahul Sharma",
                role: "Traveler • Delhi",
                text: "I travel Delhi-Jaipur every week for work. Now I earn ₹2000 extra per trip just by carrying a few packages. Best side hustle ever!",
                rating: 5,
                avatar: "RS",
              },
              {
                name: "Priya Gupta",
                role: "Sender • Jaipur",
                text: "Sent homemade sweets to my family in Delhi for just ₹200. Way cheaper than courier and it reached the same day! The traveler was so polite.",
                rating: 5,
                avatar: "PG",
              },
              {
                name: "Amit Patel",
                role: "Both • Mumbai",
                text: "The OTP handover system is genius. I feel completely safe. Trust scores give real confidence. CrowdCarry is the future of delivery.",
                rating: 5,
                avatar: "AP",
              },
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <Star
                          key={j}
                          className="h-4 w-4 fill-orange-400 text-orange-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 italic">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-sm">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{testimonial.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600 to-teal-800" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTIwIDBMNDAgMjBMMjAgNDBMMCAyMHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />

            <div className="relative px-8 py-16 sm:px-16 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-teal-100 mb-8 max-w-xl mx-auto">
                Join 10,000+ travelers and senders who are already saving money
                and earning extra income with CrowdCarry.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/login">
                  <Button
                    size="lg"
                    className="bg-white text-teal-700 hover:bg-gray-100 shadow-xl gap-2 w-full sm:w-auto"
                  >
                    <Train className="h-5 w-5" />
                    Start as Traveler
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 gap-2 w-full sm:w-auto"
                  >
                    <Package className="h-5 w-5" />
                    Send a Package
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
