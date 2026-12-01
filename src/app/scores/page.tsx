"use client";

import { useEffect, useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import Slide from "@/components/Slide";
import { chunk } from "@/lib/chunk";
import EmptyState from "@/components/EmptyState";
import { supabase, supabaseConfigured, SCORES_BUCKET } from "@/lib/supabase";

type ScoreRow = {
  id: string;
  title: string;
  youtube_url: string | null;
  file_url: string | null;
  file_name: string | null;
  created_at: string;
};

function youtubeEmbedUrl(url: string) {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/,
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

async function fetchRows(): Promise<ScoreRow[]> {
  const { data } = await supabase
    .from("gllhsn_scores")
    .select("*")
    .order("created_at", { ascending: false });
  return (data as ScoreRow[]) ?? [];
}

export default function ScoresPage() {
  const [rows, setRows] = useState<ScoreRow[] | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const formRef = useRef<HTMLElement>(null);

  // Opening the form adds its slide; slide down to it.
  useEffect(() => {
    if (showAdd)
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [showAdd]);
  const [title, setTitle] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadRows() {
    setRows(await fetchRows());
  }

  useEffect(() => {
    if (!supabaseConfigured) return;
    let cancelled = false;
    fetchRows().then((data) => {
      if (!cancelled) setRows(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      let fileUrl: string | null = null;
      let fileName: string | null = null;
      if (file) {
        const path = `${Date.now()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
          .from(SCORES_BUCKET)
          .upload(path, file);
        if (uploadError) throw uploadError;
        fileUrl = supabase.storage.from(SCORES_BUCKET).getPublicUrl(path)
          .data.publicUrl;
        fileName = file.name;
      }
      const { error: rpcError } = await supabase.rpc("gllhsn_scores_insert", {
        p_title: title,
        p_youtube_url: youtubeUrl || null,
        p_file_url: fileUrl,
        p_file_name: fileName,
        p_password: password,
      });
      if (rpcError) throw rpcError;
      setTitle("");
      setYoutubeUrl("");
      setFile(null);
      setPassword("");
      setShowAdd(false);
      await loadRows();
    } catch (err) {
      setError(
        err instanceof Error && err.message.includes("invalid password")
          ? "비밀번호가 올바르지 않습니다."
          : "등록 중 오류가 발생했습니다.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(id: string) {
    const pw = window.prompt("삭제하려면 비밀번호를 입력하세요.");
    if (!pw) return;
    const { error: rpcError } = await supabase.rpc("gllhsn_scores_delete", {
      p_id: id,
      p_password: pw,
    });
    if (rpcError) {
      alert("비밀번호가 올바르지 않습니다.");
      return;
    }
    await loadRows();
  }

  const field =
    "mt-1.5 w-full rounded-md border border-ink-2/70 bg-canvas px-3 py-2.5 text-base text-ink placeholder:text-ink-2 transition-colors hover:border-ink-2 focus:border-stole focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-stole";
  const label = "block text-sm font-medium text-ink";

  return (
    <>
      <PageHeader
        title="악보 · 자료실"
        description="연습 악보와 파트 연습 영상을 모아 둔 곳입니다. 비밀번호를 아는 분은 자료를 직접 올릴 수 있습니다."
      >
        {!supabaseConfigured ? (
          <EmptyState
            title="자료실을 잠시 열 수 없습니다"
            description="자료실 저장소가 연결되지 않았습니다. 관리자에게 알려 주세요."
          />
        ) : (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              aria-expanded={showAdd}
              aria-controls="score-form"
              className={`inline-flex h-12 items-center rounded-full px-6 text-base font-semibold transition-colors ${
                showAdd
                  ? "border border-ink text-ink hover:bg-mist"
                  : "bg-stole text-canvas hover:bg-stole-deep"
              }`}
            >
              {showAdd ? "등록 취소" : "자료 올리기"}
            </button>
            <p className="text-base text-ink-2" aria-live="polite">
              {rows === null ? "자료를 불러오는 중…" : `자료 ${rows.length}개`}
            </p>
          </div>
        )}
      </PageHeader>

      {supabaseConfigured && showAdd && (
        <Slide
          ref={formRef}
          split
          tone="mist"
          aria-labelledby="score-form-title"
        >
          <h2 id="score-form-title" className="t-section">
            자료 올리기
          </h2>
          <div className="mt-6">
            <form
              id="score-form"
              onSubmit={handleAdd}
              className="max-w-2xl space-y-4"
            >
              <div>
                <label htmlFor="score-title" className={label}>
                  제목 <span className="text-ink">*</span>
                </label>
                <input
                  id="score-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={field}
                  placeholder="예: 주의 사랑 넘치네 - 소프라노 파트"
                />
              </div>
              <div>
                <label htmlFor="score-file" className={label}>
                  악보 파일 (PDF, 이미지)
                </label>
                <input
                  id="score-file"
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  className="mt-1.5 w-full text-base file:mr-3 file:rounded-md file:border file:border-ink file:bg-canvas file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-ink hover:file:bg-mist"
                />
              </div>
              <div>
                <label htmlFor="score-youtube" className={label}>
                  참고 영상 (유튜브 링크)
                </label>
                <input
                  id="score-youtube"
                  inputMode="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  className={field}
                  placeholder="https://youtube.com/watch?v=..."
                />
              </div>
              <div>
                <label htmlFor="score-password" className={label}>
                  비밀번호 <span className="text-ink">*</span>
                </label>
                <input
                  id="score-password"
                  required
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={field}
                />
              </div>
              {error && (
                <p role="alert" className="text-base font-medium text-stole">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={busy}
                className="rounded-md bg-stole px-6 py-2.5 text-base font-semibold text-canvas transition-colors hover:bg-stole-deep disabled:cursor-wait disabled:opacity-60"
              >
                {busy ? "올리는 중…" : "올리기"}
              </button>
            </form>
          </div>
        </Slide>
      )}

      {supabaseConfigured && rows !== null && rows.length === 0 && (
        <Slide>
          <EmptyState
            title="아직 올라온 자료가 없습니다"
            description="‘자료 올리기’로 악보 파일이나 연습 영상을 추가할 수 있습니다."
          />
        </Slide>
      )}

      {supabaseConfigured &&
        rows !== null &&
        slidesOf(rows).map((group, g) => (
          <Slide
            key={g}
            split
            tone={g % 2 ? "mist" : "paper"}
            aria-label={`자료 목록 ${g + 1}`}
          >
            <h2 className="t-section">자료 목록</h2>
            <ol className="mt-4 max-w-3xl border-t border-ink">
              {group.map((row) => {
                const i = rows.indexOf(row);
                const embed = row.youtube_url
                  ? youtubeEmbedUrl(row.youtube_url)
                  : null;
                return (
                  <li key={row.id} className="border-b border-line py-5">
                    <div className="flex items-baseline gap-4">
                      <span className="num text-ink-2 w-8 shrink-0 text-lg">
                        {rows.length - i}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-lg font-semibold">{row.title}</p>
                        {row.file_url && (
                          <a
                            href={row.file_url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex min-h-11 items-center text-[15px] font-medium text-stole underline decoration-stole/60 decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-stole"
                          >
                            악보 내려받기 · {row.file_name ?? "파일"}
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(row.id)}
                        className="-my-2 inline-flex min-h-11 shrink-0 items-center px-2 text-[15px] text-ink-2 underline decoration-ink-2/70 underline-offset-4 transition-colors hover:text-stole"
                      >
                        삭제
                      </button>
                    </div>
                    {embed && (
                      <iframe
                        title={row.title}
                        className="mt-4 aspect-video w-full overflow-hidden rounded-md bg-mist sm:ml-12 sm:w-[calc(100%-3rem)]"
                        src={embed}
                        allowFullScreen
                        loading="lazy"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </Slide>
        ))}
    </>
  );
}

/** Rows with a video get a slide of their own; others go four to a slide. */
function slidesOf(rows: ScoreRow[]): ScoreRow[][] {
  const out: ScoreRow[][] = [];
  let plain: ScoreRow[] = [];
  for (const r of rows) {
    if (r.youtube_url) {
      if (plain.length) out.push(...chunk(plain, 4));
      plain = [];
      out.push([r]);
    } else plain.push(r);
  }
  if (plain.length) out.push(...chunk(plain, 4));
  return out;
}
