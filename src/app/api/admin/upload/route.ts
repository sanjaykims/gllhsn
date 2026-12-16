import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { NextResponse } from "next/server";

/**
 * Token endpoint for direct browser-to-Vercel-Blob uploads from /admin.
 * The admin password travels in clientPayload and is checked before a
 * token is issued. BLOB_READ_WRITE_TOKEN is provided by Vercel when the
 * Blob store is connected to the project.
 */
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadBody;
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        if (!process.env.ADMIN_PASSWORD || clientPayload !== process.env.ADMIN_PASSWORD) {
          throw new Error("unauthorized");
        }
        if (!/^[A-Za-z0-9][A-Za-z0-9._-]*\.mp3$/.test(pathname)) {
          throw new Error("bad filename");
        }
        return {
          allowedContentTypes: ["audio/mpeg"],
          addRandomSuffix: false,
          allowOverwrite: true,
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "upload failed" },
      { status: 400 },
    );
  }
}
