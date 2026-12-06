import * as z from "zod";
export declare const signupSchema: {
    body: z.ZodObject<{
        fName: z.ZodString;
        lName: z.ZodString;
        email: z.ZodString;
        age: z.ZodNumber;
        password: z.ZodString;
        cPassword: z.ZodString;
        gender: z.ZodEnum<{
            female: "female";
            male: "male";
        }>;
        phone: z.ZodString;
        bio: z.ZodString;
    }, z.core.$strict>;
};
export declare const signinSchema: {
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, z.core.$strict>;
};
export declare const confirmEmailSchema: {
    body: z.ZodObject<{
        email: z.ZodString;
        otp: z.ZodString;
    }, z.core.$strict>;
};
export declare const refreshtokenSchema: {
    headers: z.ZodObject<{
        authorization: z.ZodString;
    }, z.core.$loose>;
};
//# sourceMappingURL=auth.validat.d.ts.map