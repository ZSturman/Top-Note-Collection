import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    console.log('middleware', request.url)

    // Only redirect API calls to the backend
    if (request.nextUrl.pathname.startsWith('/api')) {
        const backendUrl = 'http://localhost:8080' + request.nextUrl.pathname;
        console.log("Redirecting to backendUrl:", backendUrl);
        
        return NextResponse.rewrite(backendUrl);
    }

    // For all other requests, do nothing special.
    return NextResponse.next();
}
