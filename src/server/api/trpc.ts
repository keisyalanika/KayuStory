import "server-only";

import { TRPCError, initTRPC } from "@trpc/server";
import superjson from "superjson";

import { auth } from "@/lib/auth";

export const createTRPCContext = async () => {
  const session = await auth();

  return { session };
};

type Context = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<Context>().create({
  transformer: superjson,
});

export const createTRPCRouter = t.router;
export const publicProcedure = t.procedure;

export const adminProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user || ctx.session.user.role !== "admin") {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Sesi admin tidak valid. Silakan masuk kembali.",
    });
  }

  return next({ ctx });
});
