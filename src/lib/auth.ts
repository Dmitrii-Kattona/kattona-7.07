import { NextAuthOptions } from 'next-auth'
import { PrismaAdapter } from '@auth/prisma-adapter'
import EmailProvider from 'next-auth/providers/email'
import { db } from '@/lib/db'

// TEST VERSION: only email (magic link) sign-in is enabled.
// Google and Apple OAuth have been removed for the test deployment.
export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(db) as any,
  providers: [
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: Number(process.env.EMAIL_SERVER_PORT ?? 587),
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM ?? 'noreply@kattona.fi',
    }),
  ],
  session: { strategy: 'database' },
  pages: {
    signIn:  '/auth/login',
    signOut: '/auth/logout',
    error:   '/auth/error',
    verifyRequest: '/auth/verify',
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id   = user.id
        ;(session.user as any).role = (user as any).role
        ;(session.user as any).idVerified = (user as any).idVerified
        ;(session.user as any).phone = (user as any).phone
      }
      return session
    },
  },
}
