"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Train,
  Package,
  MapPin,
  IndianRupee,
  Star,
  TrendingUp,
  Clock,
  ArrowRight,
  Shield,
  Users,
  Plus,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Demo data — in production, fetched from API
const demoStats = [
  { label: "Total Earnings", value: "₹12,500", icon: IndianRupee, color: "text-green-600", bg: "bg-green-50 dark:bg-green-900/20" },
  { label: "Active Trips", value: "3", icon: Train, color: "text-teal-600", bg: "bg-teal-50 dark:bg-teal-900/20" },
  { label: "Packages", value: "5", icon: Package, color: "text-orange-600", bg: "bg-orange-50 dark:bg-orange-900/20" },
  { label: "Trust Score", value: "94", icon: Shield, color: "text-purple-600", bg: "bg-purple-50 dark:bg-purple-900/20" },
];

const activeDeliveries = [
  {
    id: "DEL-1234",
    from: "Delhi",
    to: "Jaipur",
    package: "Handloom Sarees",
    weight: "3 kg",
    status: "IN_TRANSIT",
    price: 450,
    matchScore: 94,
    sender: "Amit Patel",
    date: "Today",
  },
  {
    id: "DEL-1235",
    from: "Delhi",
    to: "Agra",
    package: "Electronics",
    weight: "5 kg",
    status: "ACCEPTED",
    price: 600,
    matchScore: 87,
    sender: "Neha Singh",
    date: "Apr 3",
  },
];

const recentTrips = [
  { from: "Delhi", to: "Jaipur", date: "Today, 6:00 AM", status: "UPCOMING", capacity: "10 kg", price: "₹150/kg" },
  { from: "Delhi", to: "Agra", date: "Apr 3, 8:15 AM", status: "UPCOMING", capacity: "15 kg", price: "₹120/kg" },
  { from: "Jaipur", to: "Delhi", date: "Apr 8, 2:30 PM", status: "UPCOMING", capacity: "5 kg", price: "₹200/kg" },
];

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  ACCEPTED: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300",
  PICKED_UP: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300",
  IN_TRANSIT: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300",
  DELIVERED: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
  UPCOMING: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold">
          Welcome back, <span className="text-gradient">Rahul</span> 👋
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Here&apos;s your CrowdCarry overview for today
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {demoStats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`h-10 w-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Deliveries */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Package className="h-5 w-5 text-teal-600" />
              Active Deliveries
            </h2>
            <Link href="/tracking">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {activeDeliveries.map((delivery, i) => (
            <motion.div
              key={delivery.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
            >
              <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          {delivery.id}
                        </span>
                        <Badge className={statusColors[delivery.status]}>
                          {delivery.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-lg font-bold">
                        <MapPin className="h-4 w-4 text-teal-600" />
                        {delivery.from}
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                        {delivery.to}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-teal-700 dark:text-teal-400">
                        ₹{delivery.price}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="h-3 w-3 text-orange-400 fill-orange-400" />
                        <span className="text-xs text-gray-500">{delivery.matchScore}% match</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <Package className="h-3.5 w-3.5" />
                        {delivery.package} • {delivery.weight}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {delivery.sender}
                      </span>
                    </div>
                    <Link href={`/tracking/${delivery.id}`}>
                      <Button size="sm" variant="outline" className="gap-1">
                        Track <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/trips/new" className="block">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Plus className="h-4 w-4 text-teal-600" />
                  Post a New Trip
                </Button>
              </Link>
              <Link href="/packages/new" className="block">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Plus className="h-4 w-4 text-orange-500" />
                  Send a Package
                </Button>
              </Link>
              <Link href="/trips" className="block">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Users className="h-4 w-4 text-purple-500" />
                  Browse Matching Packages
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* My Trips */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Train className="h-5 w-5 text-teal-600" />
                My Upcoming Trips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentTrips.map((trip, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-teal-50 dark:hover:bg-teal-900/10 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-1.5 font-medium text-sm">
                      {trip.from}
                      <ArrowRight className="h-3 w-3 text-gray-400" />
                      {trip.to}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      <Clock className="h-3 w-3" />
                      {trip.date}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">{trip.price}</p>
                    <p className="text-xs text-gray-500">{trip.capacity}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
