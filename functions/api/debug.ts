type Env = {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  CF_PAGES_URL?: string;
  CF_PAGES_BRANCH?: string;
  CF_PAGES_COMMIT_SHA?: string;
};

export async function onRequest({ env }: { env: Env }) {
  return new Response(
    JSON.stringify({
      hasResendKey: !!env.RESEND_API_KEY,
      hasContactToEmail: !!env.CONTACT_TO_EMAIL,
      hasContactFromEmail: !!env.CONTACT_FROM_EMAIL,
      cfPagesBranch: env.CF_PAGES_BRANCH ?? null,
      cfPagesUrl: env.CF_PAGES_URL ?? null,
      cfPagesCommit: env.CF_PAGES_COMMIT_SHA ?? null,
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    }
  );
}
