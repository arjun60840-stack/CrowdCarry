"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Train,
  MapPin,
  Clock,
  Weight,
  IndianRupee,
  Plus,
  ArrowRight,
  Filter,
  Calendar,
  Users,
  Star,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const demoTrips = [
  {
    id: "1",
    traveler: "Rahul Sharma",
    avatar: "RS",
    trustScore: 94,
    from: "Delhi",
    to: "Jaipur",
    date: "Apr 1, 2026",
    time: "06:00 AM",
    weight: 10,
    pricePerKg: 150,
    transport: "Rajdhani Express",
    status: "UPCOMING",
    verified: true,
  },
  {
    id: "2",
    traveler: "Vikram Mehta",
    avatar: "VM",
    trustScore: 92,
    from: "Delhi",
    to: "Jaipur",
    date: "Apr 1, 2026",
    time: "08:00 PM",
    weight: 8,
    pricePerKg: 175,
    transport: "Volvo Bus",
    status: "UPCOMING",
    verified: true,
  },
  {
    id: "3",
    traveler: "Priya Gupta",
    avatar: "PG",
    trustScore: 97,
    from: "Jaipur",
    to: "Delhi",
    date: "Apr 8, 2026",
    time: "02:30 PM",
    weight: 5,
    pricePerKg: 200,
    transport: "Shatabdi Express",
    status: "UPCOMING",
    verified: true,
  },
  {
    id: "4",
    traveler: "Rahul Sharma",
    avatar: "RS",
    trustScore: 94,
    from: "Delhi",
    to: "Agra",
    date: "Apr 3, 2026",
    time: "08:15 AM",
    weight: 15,
    pricePerKg: 120,
    transport: "Gatimaan Express",
    status: "UPCOMING",
    verified: true,
  },
];

export default function TripsPage() {
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  const filtered = demoTrips.filter((t) => {
    if (filterFrom && !t.from.toLowerCase().includes(filterFrom.toLowerCase())) return false;
    if (filterTo && !t.to.toLowerCase().includes(filterTo.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Train className="h-8 w-8 text-teal-600" />
            Browse Trips
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Find travelers heading your way
          </p>
        </div>
        <Link href="/trips/new">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Post a Trip
          </Button>
        </Link>
      </motion.div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Filter className="h-4 w-4 text-gray-400 hidden sm:block" />
            <Input
              placeholder="From city..."
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
              className="flex-1"
            />
            <ArrowRight className="h-4 w-4 text-gray-400 hidden sm:block" />
            <Input
              placeholder="To city..."
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
              className="flex-1"
            />
            <Button variant="outline" size="sm" onClick={() => { setFilterFrom(""); setFilterTo(""); }}>
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Trips List */}
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((trip, i) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-sm">
                      {trip.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{trip.traveler}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <Star className="h-3 w-3 text-orange-400 fill-orange-400" />
                        Trust: {trip.trustScore}
                        {trip.verified && (
                          <Badge variant="success" className="ml-1 text-[10px] px-1.5 py-0">
                            ✓ Verified
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <Badge variant="default">{trip.status}</Badge>
                </div>

                {/* Route */}
                <div className="flex items-center gap-2 text-lg font-bold mb-3">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  {trip.from}
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  {trip.to}
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {trip.date}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {trip.time}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5" />
                    {trip.weight} kg available
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Train className="h-3.5 w-3.5" />
                    {trip.transport}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                  <p className="text-lg font-bold text-teal-700 dark:text-teal-400">
                    ₹{trip.pricePerKg}/kg
                  </p>
                  <Button size="sm" variant="secondary" className="gap-1 group-hover:shadow-md">
                    Request <ArrowRight className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <Train className="h-12 w-12 mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">No trips found</p>
          <p className="text-sm">Try adjusting your filters or check back later</p>
        </div>
      )}
    </div>
  );
}
