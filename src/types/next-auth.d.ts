import NextAuth, { DefaultSession } from "next-auth"

declare module "next-auth" {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    token: string
    user: {
        
      /** The user's postal address. */
      address: string
      role: string
    } & DefaultSession["user"]
  }

  interface User {
    token: string;
    role: string;
  }
}



// import { DefaultSession } from "next-auth";
// import { JWT as DefaultJWT } from "next-auth/jwt";

// declare module "next-auth" {
//   interface Session {
//     accessToken?: string;
//     user: {
//       role?: string;
//     } & DefaultSession["user"];
//   }

//   interface User {
//     role?: string;
//     accessToken?: string;
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT extends DefaultJWT {
//     accessToken?: string;
//     role?: string;
//   }
// }