import { NextResponse } from "next/server";
import { commitment, RULESET, sha256 } from "@/lib/fairness";
export function GET(){const epoch=new Date();epoch.setMinutes(0,0,0);const epochId=epoch.toISOString();const revealedDemoSeed="demo-completed-epoch-seed-not-used-for-live-ticks";const rulesetHash=sha256(RULESET);return NextResponse.json({protocol:RULESET,epoch_id:epochId,ruleset_hash:rulesetHash,commit_hash:commitment(epochId,revealedDemoSeed,rulesetHash),seed_status:"SEALED_FOR_LIVE_EPOCH",notice:"Development proof fixture. Production adapters must supply signed public randomness."})}
