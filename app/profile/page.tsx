"use client";

import { motion } from "framer-motion";
import { 
  User, Shield, ShieldCheck, MapPin, 
  Calendar, Star, Package, Train, 
  Mail, Phone, Edit3, Settings, 
  ChevronRight, ArrowRight, CheckCircle, 
  Info, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function ProfilePage() {
  const user = {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    city: "New Delhi",
    role: "TRAVELER",
    trustScore: 94,
    aadhaarVerified: true,
    totalEarnings: 12450,
    deliveries: 18,
    trips: 12,
    bio: "Frequent traveler on the Delhi-Jaipur-Agra route. Professional, verified, and always on time. Let's make logistics smarter!",
    joined: "January 2026",
    avatar: "RS"
  };

  const ratings = [
    { name: "Amit Patel", date: "Today", score: 5, comment: "Very reliable! Package arrived in perfect condition. Highly recommend Rahul." },
    { name: "Sneha Kapur", date: "Mar 25, 2026", score: 5, comment: "Great communication throughout the trip. Safe handover at the station." },
    { name: "Vikram Singh", date: "Mar 12, 2026", score: 4, comment: "Prompt and professional. Minor delay due to train schedule but kept me informed." },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 mb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative mb-12"
      >
        {/* Banner */}
        <div className="h-48 rounded-3xl bg-gradient-to-r from-teal-600 to-teal-800 shadow-xl overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTIwIDBMNDAgMjBMMjAgNDBMMCAyMHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
        </div>
        
        {/* Profile Card Overlay */}
        <div className="max-w-5xl mx-auto px-6 -mt-20 relative z-10">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="h-32 w-32 rounded-3xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-4xl font-black shadow-2xl border-4 border-white dark:border-gray-800">
                  {user.avatar}
                </div>
                {user.aadhaarVerified && (
                  <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-2 rounded-xl shadow-lg border-2 border-white dark:border-gray-800">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                  <h1 className="text-3xl font-black">{user.name}</h1>
                  <Badge className="bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400 font-bold px-3">
                    Verified Traveler
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-gray-500 dark:text-gray-400 font-medium">
                  <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-teal-600" /> {user.city}</span>
                  <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-teal-600" /> Joined {user.joined}</span>
                </div>
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 max-w-xl italic">
                  &ldquo;{user.bio}&rdquo;
                </p>
              </div>

              <div className="flex flex-col gap-3 min-w-[200px]">
                <Button className="rounded-xl gap-2 shadow-teal-500/20 shadow-lg">
                  <Edit3 className="h-4 w-4" />
                  Edit Profile
                </Button>
                <Button variant="outline" className="rounded-xl gap-2">
                  <Settings className="h-4 w-4" />
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Ratings */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid sm:grid-cols-3 gap-4">
            <Card className="border-0 shadow-lg p-6 bg-teal-50 dark:bg-teal-900/10 border-teal-100/50">
              <p className="text-[10px] uppercase tracking-widest text-teal-600 font-black mb-1">Total Earnings</p>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-black text-teal-700 dark:text-teal-400">₹{user.totalEarnings.toLocaleString()}</span>
                <TrendingUp className="h-4 w-4 text-green-500 mb-1" />
              </div>
            </Card>
            <Card className="border-0 shadow-lg p-6 bg-orange-50 dark:bg-orange-900/10 border-orange-100/50">
              <p className="text-[10px] uppercase tracking-widest text-orange-600 font-black mb-1">Deliveries</p>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-black text-orange-700 dark:text-orange-400">{user.deliveries}</span>
                <Package className="h-4 w-4 text-orange-500 mb-1" />
              </div>
            </Card>
            <Card className="border-0 shadow-lg p-6 bg-purple-50 dark:bg-purple-900/10 border-purple-100/50">
              <p className="text-[10px] uppercase tracking-widest text-purple-600 font-black mb-1">Success Rate</p>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-black text-purple-700 dark:text-purple-400">100%</span>
                <CheckCircle className="h-4 w-4 text-purple-500 mb-1" />
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Star className="h-5 w-5 text-orange-500 fill-orange-500" />
              Reviews & Feedback
            </h2>
            <div className="space-y-4">
              {ratings.map((rating, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card className="border-0 shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs">
                          {rating.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{rating.name}</p>
                          <p className="text-[10px] text-gray-400">{rating.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className={`h-3 w-3 ${j < rating.score ? "text-orange-400 fill-orange-400" : "text-gray-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 italic">&ldquo;{rating.comment}&rdquo;</p>
                  </Card>
                </motion.div>
              ))}
            </div>
            <Button variant="outline" className="w-full h-12 rounded-xl text-xs font-black uppercase tracking-widest text-gray-500">
              Show All Reviews
            </Button>
          </div>
        </div>

        {/* Right Column: AI Trust Score & Verification */}
        <div className="space-y-8">
          <Card className="border-0 shadow-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-br from-teal-700 to-teal-900 text-white pb-10">
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="h-5 w-5 text-teal-300" />
                AI Trust Score
              </CardTitle>
              <div className="mt-8 flex flex-col items-center">
                <div className="h-28 w-28 rounded-full border-8 border-teal-800 flex items-center justify-center relative">
                  <span className="text-4xl font-black">{user.trustScore}</span>
                  {/* Decorative Progress Circle */}
                  <svg className="absolute -inset-2 rotate-[-90deg]" viewBox="0 0 100 100">
                    <circle 
                      cx="50" cy="50" r="46" 
                      fill="none" stroke="white" strokeWidth="4" 
                      strokeDasharray="290" strokeDashoffset={290 - (290 * user.trustScore) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <Badge className="mt-6 bg-white/20 text-white border-0 py-1.5 px-4 font-bold tracking-widest text-[10px] uppercase">
                  Top 2% High-Trust User
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Score Breakdown</p>
                {[
                  { label: "Identity Verification", val: 100 },
                  { label: "Delivery Reliability", val: 98 },
                  { label: "Communication Score", val: 92 },
                  { label: "Profile Completion", val: 100 }
                ].map((item, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{item.label}</span>
                      <span className="text-teal-600">{item.val}%</span>
                    </div>
                    <Progress value={item.val} className="h-1.5 bg-gray-100 dark:bg-gray-800" />
                  </div>
                ))}
              </div>
              
              <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-900/10 border border-teal-100 dark:border-teal-800/30 flex gap-3">
                <Info className="h-5 w-5 text-teal-600 flex-shrink-0" />
                <p className="text-[10px] text-teal-800 dark:text-teal-300">
                  Your high Trust Score helps you match <strong>40% faster</strong> with high-value packages.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">Identity Badges</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-800/30 flex flex-col items-center text-center">
                <ShieldCheck className="h-8 w-8 text-green-600 mb-2" />
                <p className="text-[10px] font-black uppercase text-green-700">Aadhaar Verified</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800/30 flex flex-col items-center text-center">
                <Mail className="h-8 w-8 text-blue-600 mb-2" />
                <p className="text-[10px] font-black uppercase text-blue-700">Email Verified</p>
              </div>
              <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/10 border border-orange-100 dark:border-orange-800/30 flex flex-col items-center text-center">
                <Phone className="h-8 w-8 text-orange-600 mb-2" />
                <p className="text-[10px] font-black uppercase text-orange-700">Phone Verified</p>
              </div>
              <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border-dashed border-2 flex flex-col items-center justify-center text-center group cursor-pointer hover:border-teal-500 transition-colors">
                <Edit3 className="h-8 w-8 text-gray-300 group-hover:text-teal-500 mb-2" />
                <p className="text-[10px] font-black uppercase text-gray-400 group-hover:text-teal-600">Add LinkedIn</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
