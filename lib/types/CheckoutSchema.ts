import z from "zod";

export const checkoutSchema=z.object({
    name:z.string()
            .trim()
            .min(3,"Name must be at least 3 characters")
            .max(80,"Name cannot exceed 80 characters"),
    email:z.string()
            .trim()
            .email("Please enter valid email"),
    phone: z
          .string()
          .min(10, "phone number is required")
          .regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format"),
        address: z
          .string()
          .min(5, "Address must be at least 5 character long")
          .max(100, "Address should be within 100 characters"),
        
        city:z.string().trim().min(2,"City is required"),
        district:z
            .string()
            .trim()
            .min(2,"District is required"),
        paymentMethod:z.enum(["cod","esewa"]),
});

export type CheckoutFormValues=z.infer<typeof checkoutSchema>;