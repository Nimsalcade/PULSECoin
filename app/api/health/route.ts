import { NextResponse } from "next/server";
export function GET(){return NextResponse.json({status:"ok",service:"pulse-web",clock:new Date().toISOString(),schema_version:1})}
