"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Package, MapPin, Train, Shield, Clock, 
  CheckCircle, ArrowRight, Phone, MessageSquare, 
  Map as MapIcon, Navigation, Info, ChevronRight,
  User, IndianRupee, Star, Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";

export default function TrackingDetailPage({ params }: { params: { id: string } }) {
  const [progress, setProgress] = useState(65);
  const [activeTab, setActiveTab] = useState<"map" | "chat" | "details">("map");
  const [handoverOtp, setHandoverOtp] = useState("");

  // Simulated delivery data
  const delivery = {
    id: params.id || "DEL-1234",
    status: "IN_TRANSIT",
    from: "New Delhi",
    to: "Jaipur Junction",
    currentLocation: "Near Gurugram",
    eta: "2 hrs 15 mins",
    traveler: {
      name: "Rahul Sharma",
      phone: "+91 98765 43210",
      trustScore: 94,
      image: "RS"
    },
    sender: {
      name: "Amit Patel",
      image: "AP"
    },
    item: "Handloom Sarees (3kg)",
    price: 450,
    startTime: "06:00 AM",
    estArrival: "11:30 AM"
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
            <Link href="/dashboard" className="hover:text-teal-600 underline-offset-4 hover:underline">Dashboard</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-bold text-teal-600">Track {delivery.id}</span>
          </div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Navigation className="h-8 w-8 text-teal-600 animate-pulse" />
            Live Tracking
          </h1>
        </div>
        <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 px-4 py-1.5 text-sm font-bold">
          {delivery.status.replace("_", " ")}
        </Badge>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tracking Tabs */}
          <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-2xl w-fit">
            <button 
              onClick={() => setActiveTab("map")}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === "map" ? "bg-white dark:bg-gray-700 shadow-md text-teal-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <MapIcon className="h-4 w-4 inline mr-2" />
              Live Map
            </button>
            <button 
              onClick={() => setActiveTab("chat")}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === "chat" ? "bg-white dark:bg-gray-700 shadow-md text-teal-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <MessageSquare className="h-4 w-4 inline mr-2" />
              Chat
            </button>
            <button 
              onClick={() => setActiveTab("details")}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === "details" ? "bg-white dark:bg-gray-700 shadow-md text-teal-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              <Info className="h-4 w-4 inline mr-2" />
              Details
            </button>
          </div>

          {/* Map Simulation */}
          {activeTab === "map" && (
            <Card className="border-0 shadow-2xl overflow-hidden relative min-h-[450px]">
              {/* Simulated Map Visual */}
              <div className="absolute inset-0 bg-[#f8f9fa] dark:bg-[#1a1c1e] bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/77.1025,28.7041,7,0/800x600?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTAwMHozN282YXp3bm1nZjcifQ==')] bg-cover bg-center">
                {/* Simulated Route Line */}
                <div className="absolute top-1/2 left-1/4 right-1/4 h-1 bg-teal-200 dark:bg-teal-900 -translate-y-1/2" />
                
                {/* Animated Traveler Icon */}
                <motion.div 
                  className="absolute top-1/2 left-[65%] -translate-x-1/2 -translate-y-1/2 z-10"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <div className="relative">
                    <div className="absolute -inset-4 bg-teal-500/20 rounded-full animate-ping" />
                    <div className="bg-teal-600 text-white p-3 rounded-2xl shadow-2xl border-2 border-white dark:border-gray-800">
                      <Train className="h-6 w-6" />
                    </div>
                  </div>
                </motion.div>

                {/* Destination Marker */}
                <div className="absolute top-1/2 right-1/4 -translate-y-1/2">
                  <div className="bg-orange-500 text-white p-2 rounded-xl shadow-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-white/20">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Current Speed</p>
                  <p className="text-2xl font-black text-teal-700 dark:text-teal-400">82 <span className="text-sm font-medium">km/h</span></p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="icon" className="h-10 w-10 rounded-xl bg-white text-gray-900 hover:bg-gray-100 shadow-lg">
                    <Plus className="h-5 w-5" />
                  </Button>
                  <Button size="icon" className="h-10 w-10 rounded-xl bg-white text-gray-900 hover:bg-gray-100 shadow-lg">
                    <Star className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Chat Simulation */}
          {activeTab === "chat" && (
            <Card className="border-0 shadow-xl overflow-hidden h-[450px] flex flex-col">
              <div className="p-4 border-b dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-teal-600 flex items-center justify-center text-white font-bold">
                    RS
                  </div>
                  <div>
                    <p className="font-bold text-sm">Rahul Sharma</p>
                    <p className="text-[10px] text-green-600 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                      Online • Traveling
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Phone className="h-4 w-4" />
                  Call
                </Button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-950/50">
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-tl-none bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                    <p className="text-sm">Hi Amit! I&apos;ve just crossed Gurugram. Everything is on schedule.</p>
                    <p className="text-[10px] text-gray-400 mt-2">08:45 AM</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[80%] rounded-2xl rounded-tr-none bg-teal-600 text-white p-4 shadow-md">
                    <p className="text-sm">Great to hear, Rahul. I&apos;m tracking you on the map. See you at Jaipur station!</p>
                    <p className="text-[10px] text-teal-200 mt-2">08:47 AM</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-[80%] rounded-2xl rounded-tl-none bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                    <p className="text-sm">Perfect. I&apos;ll be at Platform 3. Will ping you once I reach.</p>
                    <p className="text-[10px] text-gray-400 mt-2">08:50 AM</p>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t dark:border-gray-800 flex gap-2">
                <Input placeholder="Type a message..." className="rounded-xl" />
                <Button size="icon" className="rounded-xl flex-shrink-0">
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </Card>
          )}

          {/* Detailed Info */}
          {activeTab === "details" && (
            <Card className="border-0 shadow-xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Shipment Progress</h3>
                    <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-800">
                      {[
                        { label: "Handover Complete", time: "05:45 AM", status: "completed" },
                        { label: "Trip Started (New Delhi)", time: "06:10 AM", status: "completed" },
                        { label: "In Transit (Gurugram)", time: "08:30 AM", status: "active" },
                        { label: "Arrival at Jaipur", time: "Est. 11:30 AM", status: "pending" },
                        { label: "Delivery to Recipient", time: "Pending", status: "pending" }
                      ].map((step, i) => (
                        <div key={i} className="relative">
                          <div className={`absolute -left-8 top-1 h-6 w-6 rounded-full border-4 border-white dark:border-gray-900 z-10 flex items-center justify-center ${
                            step.status === "completed" ? "bg-teal-500" : step.status === "active" ? "bg-orange-500 animate-pulse" : "bg-gray-300 dark:bg-gray-700"
                          }`}>
                            {step.status === "completed" && <CheckCircle className="h-3 w-3 text-white" />}
                          </div>
                          <div>
                            <p className={`text-sm font-bold ${step.status === "pending" ? "text-gray-400" : ""}`}>{step.label}</p>
                            <p className="text-xs text-gray-500">{step.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Package Details</h3>
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-800 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-500">Item</span>
                        <span className="text-xs font-bold">{delivery.item}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-500">Delivery Fee</span>
                        <span className="text-xs font-bold text-teal-600">₹{delivery.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-gray-500">Insurance</span>
                        <span className="text-xs font-bold text-green-600">Covered up to ₹5000</span>
                      </div>
                      <div className="pt-2 border-t border-dashed border-gray-300 dark:border-gray-700">
                        <p className="text-[10px] text-gray-500 italic">&ldquo;Handle with care, ethnic wear for a wedding.&rdquo;</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar Status & Actions */}
        <div className="space-y-6">
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardHeader className="bg-teal-700 text-white pb-6">
              <CardTitle className="text-lg">Delivery Status</CardTitle>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-3xl font-black">{progress}%</p>
                  <p className="text-[10px] uppercase tracking-wider text-teal-100">Journey Progress</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">{delivery.eta}</p>
                  <p className="text-[10px] uppercase tracking-wider text-teal-100">Est. Arrival</p>
                </div>
              </div>
              <Progress value={progress} className="h-2 mt-4 bg-teal-800/50" />
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700 shadow-inner">
                  <User className="h-6 w-6 text-teal-600" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Traveler</p>
                  <p className="font-bold">{delivery.traveler.name}</p>
                  <div className="flex items-center gap-1 text-xs text-orange-500">
                    <Star className="h-3 w-3 fill-orange-500" />
                    <span>{delivery.traveler.trustScore} AI Trust Score</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="outline" className="h-9 w-9 rounded-xl">
                    <Phone className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="pt-6 border-t dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold flex items-center gap-2">
                    <Shield className="h-4 w-4 text-orange-500" />
                    Handover Security
                  </h3>
                  <Badge variant="outline" className="text-[10px]">Step 3/4</Badge>
                </div>
                
                <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800/30">
                  <p className="text-xs text-orange-800 dark:text-orange-300 font-medium mb-3">
                    Unlock pickup by providing this code to the traveler at the station:
                  </p>
                  <div className="flex gap-2 justify-center">
                    {[4, 5, 2, 3].map((digit, i) => (
                      <div key={i} className="h-12 w-10 flex items-center justify-center bg-white dark:bg-gray-800 rounded-xl border-2 border-orange-200 dark:border-orange-800 font-extrabold text-xl text-orange-600">
                        {digit}
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-center mt-3 text-orange-500 italic">
                    DO NOT share this code until the item is in your hands.
                  </p>
                </div>
              </div>

              <div className="pt-4 space-y-3">
                <Button className="w-full h-12 rounded-2xl gap-2 font-bold shadow-teal-500/20 shadow-xl">
                  Contact Support
                </Button>
                <Link href="/help" className="block text-center text-xs text-gray-400 hover:text-teal-600 transition-colors">
                  Report an issue with this delivery
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
