import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";


export async function deCodeUserToken() :Promise<string | null>
{

    const cookie= await cookies();
  const nextAuthToken =  cookie.get('next-auth.session-token')?.value
  const jwt= await   decode({ token:nextAuthToken ,secret:process.env.NEXTAUTH_SECRET!})
  if(jwt){

 return jwt.routetoken as string

  }else{
    return null
  }

}