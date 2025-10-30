import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // Parse the incoming JSON body from the frontend
    const body = await request.json();
    console.log("Body", body);
    // Forward this data to your NestJS backend using Axios
    const res = await axios.post("http://localhost:3001/user/signup", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Return successful response to the frontend
    return NextResponse.json(res.data, { status: res.status });
  } catch (error) {
    console.error("Error in signup route:", error);

    // Handle backend or network errors gracefully
    if (error.response) {
      // The request was made and server responded with a non-2xx status
      return NextResponse.json(
        { message: error.response.data?.message || "Signup failed" },
        { status: error.response.status }
      );
    } else if (error.request) {
      // The request was made but no response received
      return NextResponse.json(
        { message: "No response from server. Please try again later." },
        { status: 503 }
      );
    } else {
      // Something else happened while setting up the request
      return NextResponse.json(
        { message: "Internal Server Error" },
        { status: 500 }
      );
    }
  }
}
