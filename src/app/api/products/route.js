import { NextResponse } from "next/server";
import CategoryModel from "@/models/Category";
import connectToDB from "../../../../configs/db";

export async function GET() {
  try {
    await connectToDB();

    const allCategories = await CategoryModel.find().lean();

    return NextResponse.json({ allCategories }, { status: 200 });
  } catch (error) {
    console.error("CATEGORIES GET ERROR:", error);

    return NextResponse.json(
      { message: "Failed to get categories", error: error.message },
      { status: 500 }
    );
  }
}
