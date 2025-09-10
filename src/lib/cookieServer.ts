import { cookies } from "next/headers";

export async function getCookieServer(){

    const useCookies = await cookies();
    const token = useCookies.get("session")?.value;

    return token || null;
}