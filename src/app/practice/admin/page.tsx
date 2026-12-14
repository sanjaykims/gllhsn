"use client";

import { useMemo, useState } from "react";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import { PARTS } from "@/data/practice";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import {
  parsePracticeMessage,
  practiceEntryCode,
} from "@/lib/practiceMessage";

/**
 * Paste the conductor's KakaoTalk message; get a ready-to-commit entry for
 * src/data/practice.ts. See docs/practice.md for the weekly workflow and
 * the planned Supabase table that removes the commit step.
 */
export default function PracticeAdminPage() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [password, setPassword] = useState("");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const song = useMemo(
    () => (text.trim() ? parsePracticeMessage(text) : null),
    [text],
  );
  const code = song ? practiceEntryCode(song) : "";

  return (
    <>
      <PageHeader
        title="찬양연습 등록"
        description="지휘자님의 카카오톡 메시지를 그대로 붙여넣으면 날짜·제목·작곡가·파트 링크를 자동으로 읽습니다."
      />
      <Slide aria-label="메시지 붙여넣기">
        <label className="block text-base font-medium" htmlFor="kakao">
          카카오톡 메시지
        </label>
        <textarea
          id="kakao"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder={
            "2026.12.20 주를 찬양하라-Don Besig\n소프라노\nhttps://youtu.be/…\n알토\n…"
          }
          className="mt-2 w-full rounded-md border border-ink-2/50 bg-canvas px-3 py-2.5 text-base focus:border-stole focus:outline-none"
        />
        {text.trim() && !song && (
          <p className="mt-3 text-base">
            날짜(예: 2026.12.20)를 찾지 못했어요. 메시지를 다시 확인해
            주세요.
          </p>
        )}
        {song && (
          <div className="mt-6">
            <h2 className="t-section">읽은 내용</h2>
            <ul className="mt-3 space-y-1 text-lg">
              <li>날짜: {song.serviceDate}</li>
              <li>제목: {song.title || "(없음)"}</li>
              <li>작곡가: {song.composer ?? "(없음)"}</li>
              {PARTS.map((p) => (
                <li key={p.key}>
                  {p.label}:{" "}
                  {song.videos[p.key] ? (
                    <a
                      className="text-stole underline underline-offset-4"
                      href={`https://www.youtube.com/watch?v=${song.videos[p.key]}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      영상 확인 ↗
                    </a>
                  ) : (
                    "찾지 못함"
                  )}
                </li>
              ))}
            </ul>
            <h2 className="t-section mt-8">등록 코드</h2>
            <p className="mt-2 text-base text-ink-2">
              아래 내용을 복사해 산뮤제이에게 보내거나,{" "}
              <code>src/data/practice.ts</code> 목록 맨 위에 넣고 배포하면
              됩니다.
            </p>
            <pre className="mt-3 overflow-x-auto rounded-md bg-mist p-4 text-sm">
              {code}
            </pre>
            {supabaseConfigured && (
              <div className="mt-8">
                <h2 className="t-section">바로 등록하기</h2>
                <label className="mt-3 block text-base font-medium" htmlFor="pw">
                  관리자 비밀번호
                </label>
                <input
                  id="pw"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full max-w-sm rounded-md border border-ink-2/50 bg-canvas px-3 py-2.5 text-base focus:border-stole focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!password || saveState === "saving"}
                  onClick={async () => {
                    setSaveState("saving");
                    const { error } = await supabase.rpc(
                      "choir_practice_upsert",
                      {
                        p_service_date: song.serviceDate,
                        p_title: song.title,
                        p_composer: song.composer ?? null,
                        p_soprano: song.videos.soprano ?? null,
                        p_alto: song.videos.alto ?? null,
                        p_tenor: song.videos.tenor ?? null,
                        p_bass: song.videos.bass ?? null,
                        p_password: password,
                      },
                    );
                    setSaveState(error ? "error" : "saved");
                  }}
                  className="mt-4 block min-h-12 rounded-md bg-stole px-5 py-2 text-base font-bold text-canvas disabled:opacity-45"
                >
                  {saveState === "saving"
                    ? "등록 중…"
                    : saveState === "saved"
                      ? "등록했어요 ✓"
                      : "찬양연습에 등록하기"}
                </button>
                {saveState === "error" && (
                  <p className="mt-3 text-base">
                    등록하지 못했어요. 비밀번호를 확인하거나, 아래 코드를
                    복사해 보내 주세요.
                  </p>
                )}
              </div>
            )}
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(code);
                setCopied(true);
              }}
              className="mt-4 min-h-12 rounded-md bg-stole px-5 py-2 text-base font-bold text-canvas"
            >
              {copied ? "복사했어요 ✓" : "코드 복사하기"}
            </button>
          </div>
        )}
      </Slide>
    </>
  );
}
