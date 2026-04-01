"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
  Star,
  Package,
  X,
  CheckCircle,
  Loader2,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/toast-provider";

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
  const [requestModal, setRequestModal] = useState<(typeof demoTrips)[0] | null>(null);
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [packageWeight, setPackageWeight] = useState("2");
  const { toast } = useToast();

  const handleRequest = async () => {
    if (!requestModal) return;
    setLoadingId(requestModal.id);
    await new Promise((r) => setTimeout(r, 1200));
    setLoadingId(null);
    setRequestedIds((prev) => [...prev, requestModal.id]);
    toast(`🚂 Request sent to ${requestModal.traveler}! You'll be notified once accepted.`, "success");
    setRequestModal(null);
  };

  const filtered = demoTrips.filter((t) => {
    if (filterFrom && !t.from.toLowerCase().includes(filterFrom.toLowerCase())) return false;
    if (filterTo && !t.to.toLowerCase().includes(filterTo.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 relative">
      {/* Request Modal */}
      <AnimatePresence>
        {requestModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setRequestModal(null); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 w-full max-w-md border border-gray-100 dark:border-gray-800"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Train className="h-5 w-5 text-teal-600" />
                  Send Package Request
                </h2>
                <button
                  onClick={() => setRequestModal(null)}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mb-6 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 space-y-2">
                <div className="flex items-center gap-2 font-bold text-lg">
                  <MapPin className="h-4 w-4 text-teal-600" />
                  {requestModal.from}
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                  {requestModal.to}
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{requestModal.date}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{requestModal.time}</span>
                  <span className="flex items-center gap-1"><Train className="h-3.5 w-3.5" />{requestModal.transport}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-6 w-6 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-bold text-xs">
                    {requestModal.avatar}
                  </div>
                  <span className="font-medium">{requestModal.traveler}</span>
                  <div className="flex items-center gap-0.5 text-xs text-gray-400">
                    <Star className="h-3 w-3 text-orange-400 fill-orange-400" />
                    {requestModal.trustScore}
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold flex items-center gap-2">
                    <Package className="h-4 w-4 text-orange-500" />
                    Package Weight (kg)
                  </label>
                  <Input
                    type="number"
                    value={packageWeight}
                    onChange={(e) => setPackageWeight(e.target.value)}
                    min="0.5"
                    max={requestModal.weight.toString()}
                    step="0.5"
                    placeholder="e.g. 2"
                  />
                  <p className="text-xs text-gray-400">Available capacity: {requestModal.weight} kg</p>
                </div>
                <div className="p-4 rounded-xl bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-800/30">
                  <p className="text-sm font-semibold text-teal-800 dark:text-teal-200">
                    Estimated Cost: <span className="text-xl font-black">₹{Math.round(Number(packageWeight) * requestModal.pricePerKg)}</span>
                  </p>
                  <p className="text-xs text-teal-600 dark:text-teal-400 mt-0.5">₹{requestModal.pricePerKg}/kg × {packageWeight} kg</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => setRequestModal(null)}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 gap-2"
                  onClick={handleRequest}
                  disabled={loadingId === requestModal.id}
                  id={`send-request-btn-${requestModal.id}`}
                >
                  {loadingId === requestModal.id ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
                  ) : (
                    <><Send className="h-4 w-4" /> Send Request</>
                  )}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2 text-gradient">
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
      <Card className="mb-6 shadow-lg border-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <Filter className="h-4 w-4 text-gray-400 hidden sm:block" />
            <Input
              placeholder="From city..."
              value={filterFrom}
              onChange={(e) => setFilterFrom(e.target.value)}
              className="flex-1 rounded-xl"
            />
            <ArrowRight className="h-4 w-4 text-gray-400 hidden sm:block" />
            <Input
              placeholder="To city..."
              value={filterTo}
              onChange={(e) => setFilterTo(e.target.value)}
              className="flex-1 rounded-xl"
            />
            <Button variant="outline" size="sm" onClick={() => { setFilterFrom(""); setFilterTo(""); }} className="rounded-xl">
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Requested summary banner */}
      {requestedIds.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-2xl bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-700/40 flex items-center gap-3"
        >
          <CheckCircle className="h-5 w-5 text-teal-600 flex-shrink-0" />
          <p className="text-sm font-semibold text-teal-800 dark:text-teal-200">
            <strong>{requestedIds.length}</strong> request{requestedIds.length > 1 ? "s" : ""} sent! Travelers will confirm shortly.
          </p>
        </motion.div>
      )}

      {/* Trips List */}
      <div className="grid sm:grid-cols-2 gap-4">
        {filtered.map((trip, i) => {
          const isRequested = requestedIds.includes(trip.id);
          return (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className={`hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${isRequested ? "ring-2 ring-teal-500 ring-offset-2" : ""}`}>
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
                    <Button
                      size="sm"
                      variant={isRequested ? "default" : "secondary"}
                      className={`gap-1 ${isRequested ? "bg-green-600 hover:bg-green-700" : "group-hover:shadow-md"}`}
                      onClick={() => !isRequested && setRequestModal(trip)}
                      disabled={isRequested}
                      id={`request-btn-${trip.id}`}
                    >
                      {isRequested ? (
                        <><CheckCircle className="h-3 w-3" /> Requested</>
                      ) : (
                        <>Request <ArrowRight className="h-3 w-3" /></>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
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
