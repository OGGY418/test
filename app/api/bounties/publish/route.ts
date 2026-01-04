// m1_hack/test/app/api/bounties/publish/route.ts
import { NextRequest, NextResponse } from "next/server";
import { x402Paywall } from "x402plus";

// Define a type for the Express-style middleware returned by x402plus
type X402Middleware = (req: unknown, res: unknown, next: () => Promise<NextResponse>) => Promise<NextResponse>;

async function publishBountyHandler(req: NextRequest) {
  try {
    const bountyData = await req.json();
    console.log("Verified Payment. Listing Bounty:", (bountyData as { title: string }).title);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to publish" }, { status: 500 });
  }
}

const paywall = x402Paywall(
  process.env.X402_PAY_TO_ADDRESS as string,
  {
    "POST /api/bounties/publish": {
      network: "movement",
      asset: "0x1::aptos_coin::AptosCoin",
      maxAmountRequired: "1000000",
      description: "Superteam Earn Listing Fee",
    },
  },
  { url: "https://facilitator.stableyard.fi" }
);

export async function POST(req: NextRequest) {
  // Use a type-safe cast instead of 'any' to satisfy the 3-argument requirement
  return (paywall as unknown as X402Middleware)(
    req, 
    NextResponse, 
    async () => publishBountyHandler(req)
  );
}