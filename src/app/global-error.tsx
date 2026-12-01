"use client"; // Error boundaries must be Client Components

/**
 * Last-resort error page, used when the root layout itself fails. It renders
 * its own document without globals.css, so styles are inline.
 */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="ko">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#f7f9f8",
          color: "#17181c",
          fontFamily: '"Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif',
          wordBreak: "keep-all",
          padding: "0 20px",
        }}
      >
        <title>호산나찬양대 | 갈릴리교회</title>
        <main style={{ maxWidth: 480 }}>
          <h1 style={{ fontSize: 32, fontWeight: 600, margin: 0 }}>
            페이지를 불러오지 못했습니다
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "#555b61" }}>
            잠시 문제가 생겼습니다. 다시 시도해 주세요.
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              marginTop: 16,
              height: 48,
              padding: "0 24px",
              border: 0,
              borderRadius: 6,
              background: "#6b2233",
              color: "#f7f9f8",
              fontSize: 16,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            다시 시도
          </button>
        </main>
      </body>
    </html>
  );
}
