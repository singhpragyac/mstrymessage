import {z} from "zod";


export const verifySchem = z.object({
    code: z.string().length(6, "verification code should be 6 digits")
})