import { NextRequest, NextResponse } from "next/server";
import {
  isAdminAuthConfigured,
  isRequestAdminAuthenticated,
} from "@/lib/adminAuth";
import { getStorageStatus } from "@/lib/leadsStore";
import { getNotificationConfigStatus } from "@/lib/notifications";

export async function GET(request: NextRequest) {
  const configured = isAdminAuthConfigured();
  const authenticated = configured && isRequestAdminAuthenticated(request);

  return NextResponse.json({
    configured,
    authenticated,
    ...(authenticated
      ? {
          storage: getStorageStatus(),
          notifications: getNotificationConfigStatus(),
        }
      : {}),
  });
}
