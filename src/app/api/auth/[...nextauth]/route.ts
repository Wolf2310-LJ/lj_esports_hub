import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                // Simple hardcoded check for prototype
                if (
                    credentials?.username === "admin" &&
                    credentials?.password === "admin"
                ) {
                    return { id: "1", name: "Admin User", email: "admin@lj.com" };
                }
                return null;
            },
        }),
    ],
    pages: {
        signIn: "/api/auth/signin", // Use default or custom
    },
    secret: process.env.NEXTAUTH_SECRET || "very-secret-secret-key-123", // Fallback for dev
});

export { handler as GET, handler as POST };
