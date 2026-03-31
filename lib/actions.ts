"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { calculateMatchScore } from "./utils";

/**
 * Simulate matching matching engine:
 * Finds the best traveler-trip for a given package request.
 */
export async function matchPackageWithTrips(packageId: string) {
  // In a real app, this would query the DB for all 'UPCOMING' trips
  // and run calculateMatchScore for each.
  console.log(`[Matching Engine] Searching for best trips for package ${packageId}...`);
  
  // Return mock result
  return {
    success: true,
    matches: [
      { tripId: "1", score: 94, traveler: "Rahul Sharma", price: 450 },
      { tripId: "4", score: 87, traveler: "Vikram Mehta", price: 480 },
    ]
  };
}

/**
 * Update delivery status with verification (OTP simulation)
 */
export async function updateDeliveryStatus(deliveryId: string, status: string, otp?: string) {
  console.log(`[Update] Status of ${deliveryId} changed to ${status}`);
  
  if (status === "PICKED_UP" && otp !== "4523") {
    throw new Error("Invalid Handover OTP");
  }

  revalidatePath(`/tracking/${deliveryId}`);
  return { success: true };
}

/**
 * Post a new trip (mock)
 */
export async function postTrip(formData: FormData) {
  const data = Object.fromEntries(formData);
  console.log("[Trip] Posting new trip:", data);
  
  // Real DB insert would go here
  
  revalidatePath("/dashboard");
  revalidatePath("/trips");
  return { success: true, id: "TEMP-TRIP-123" };
}

/**
 * Post a new package (mock)
 */
export async function postPackage(formData: FormData) {
  const data = Object.fromEntries(formData);
  console.log("[Package] Posting new package:", data);
  
  // Real DB insert would go here

  revalidatePath("/dashboard");
  revalidatePath("/packages");
  return { success: true, id: "TEMP-PKG-123" };
}
