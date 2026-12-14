import { auth } from "@/lib/auth"; // Imports Better Auth Handler

const hander = auth.handler;
export { hander as GET, hander as POST}; // exporting handler for both methods we will need