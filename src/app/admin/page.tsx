"use client";

import { useState } from "react";
import { upload as blobUpload } from "@vercel/blob/client";

/**
 * Weekly upload page (not linked from navigation). Enter the admin
 * password, pick the Sunday MP3 named by date (YYYY-MM-DD.mp3), upload,
 * then add the matching entry to src/data/audio.ts.
 */
export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  async function upload() {
    if (!file) return;
    setStatus("업로드 중…");
    try {
      const blob = await blobUpload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
        clientPayload: password,
      });
      setStatus(`완료: ${blob.url} — 이제 src/data/audio.ts 맨 위에 항목을 추가하세요.`);
    } catch {
      setStatus("업로드에 실패했습니다. 비밀번호와 파일 이름을 확인해 주세요.");
    }
  }

  return (
    <main className="mx-auto max-w-xl px-5 py-16">
      <h1 className="t-title">주간 찬양 업로드</h1>
      <p className="mt-3 text-ink-2">
        파일 이름은 날짜 형식(예: 2026-12-20.mp3)으로 준비해 주세요.
      </p>
      <label className="mt-8 block">
        <span className="t-label">관리자 비밀번호</span>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-2 h-12 w-full rounded-[4px] border border-line px-3"
        />
      </label>
      <label className="mt-6 block">
        <span className="t-label">MP3 파일</span>
        <input
          type="file"
          accept="audio/mpeg,.mp3"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="mt-2 block w-full"
        />
      </label>
      <button
        type="button"
        onClick={upload}
        disabled={!file || !password}
        className="mt-8 inline-flex h-12 items-center rounded-full bg-stole px-7 font-semibold text-canvas disabled:opacity-40"
      >
        업로드
      </button>
      {status && <p className="mt-6 break-all">{status}</p>}
    </main>
  );
}
