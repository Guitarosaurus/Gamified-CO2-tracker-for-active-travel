import { betterAuth } from "better-auth";
import { expo } from "@better-auth/expo";

export const auth = betterAuth({
    plugins: [expo()],
    emailAndPassword: {
        enabled: true, // enables authentication using email and password
    },
    trustedOrigins: ["testapp://",

        // Development mode - Expo exp:// with local ip
        ...(process.env.NODE_ENV == "development" ? [
            "exp://",
            "exp://**",
            "exp://192/168/*/*:*/**",
        ]: [])
    ],
    logger: {
        log: (level, message, ...args) => {
        console.log(`${level}: ${message}`);
        console.log(JSON.stringify(args, null, 2));
    }},
})
