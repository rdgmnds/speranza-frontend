import { NextRequest, NextResponse } from "next/server";
import { getCookieServer } from "@/lib/cookieServer";
import { api } from "./services/api";

export async function middleware( req: NextRequest ){

    // busca tudo da url
    const { pathname } = req.nextUrl
    //////

    if (pathname.startsWith("/_next") || pathname === "/" ){
        return NextResponse.next();
    }

    const token = await getCookieServer();

    
    if( pathname.startsWith("/dashboard")){
        // verifica se o usuário possui token
        if (!token){
            return NextResponse.redirect(new URL("/", req.url));
        }

        // verifica se o token é válido
        const isValid = await validateToken(token);

        if (!isValid){
            return NextResponse.redirect(new URL("/", req.url));
        }
    }

    return NextResponse.next();

}

async function validateToken(token: string){

    if (!token) return false;

    try {
        await api.get("/me", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        return true;

    }catch(err){
        return false;
    }

}