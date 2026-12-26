import { ImageResponse } from "next/og";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_IMAGE_CONTENT_TYPE = "image/png" as const;

export interface AipayaOgImageOptions {
  eyebrow: string;
  title: string;
  subtitle: string;
}

const GRID_COLUMNS = [120, 240, 360, 480, 600, 720, 840, 960, 1080];

export function renderAipayaOgImage({
  eyebrow,
  title,
  subtitle,
}: AipayaOgImageOptions) {
  const headlineSize = title.length > 44 ? 54 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          backgroundColor: "#FAF8F3",
          color: "#0C1220",
          padding: "60px 72px 54px 72px",
          overflow: "hidden",
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Subtle vertical architectural grid lines */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            display: "flex",
          }}
        >
          {GRID_COLUMNS.map((x) => (
            <div
              key={x}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: x,
                width: "1px",
                backgroundColor: "rgba(12, 18, 32, 0.055)",
              }}
            />
          ))}
        </div>

        {/* Subtle cobalt diagonal corner accent at bottom right */}
        <svg
          width="320"
          height="320"
          viewBox="0 0 320 320"
          fill="none"
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
          }}
        >
          <polygon points="320,88 320,320 88,320" fill="#2447F9" fillOpacity="0.11" />
          <polygon points="320,164 320,320 164,320" fill="#2447F9" fillOpacity="0.88" />
          <polygon points="320,234 320,320 234,320" fill="#0C1220" />
          <line
            x1="56"
            y1="320"
            x2="320"
            y2="56"
            stroke="#2447F9"
            strokeOpacity="0.32"
            strokeWidth="2"
          />
        </svg>

        {/* Top header: AIPaya geometric A brand mark + wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <svg width="46" height="46" viewBox="0 0 40 40" fill="none">
              <path
                d="M17.2 7.5C18.3 5.2 21.7 5.2 22.8 7.5L33.5 30.2C34.4 32.1 33 34.3 30.9 34.3H25.7C24.5 34.3 23.4 33.6 22.9 32.5L20 26.2L17.1 32.5C16.6 33.6 15.5 34.3 14.3 34.3H9.1C7 34.3 5.6 32.1 6.5 30.2L17.2 7.5Z"
                fill="#0C1220"
              />
              <path d="M20 15.4L23.2 22.6H16.8L20 15.4Z" fill="#FAF8F3" />
              <path d="M15.8 25.8H21.2L19.4 29.5H13.9L15.8 25.8Z" fill="#2447F9" />
            </svg>
            <span
              style={{
                fontSize: "34px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                color: "#0C1220",
              }}
            >
              AIPaya
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 16px",
              borderRadius: "999px",
              border: "1px solid rgba(12, 18, 32, 0.14)",
              backgroundColor: "rgba(255, 255, 255, 0.72)",
              fontSize: "14px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#3E4350",
            }}
          >
            Creative Technology Studio
          </div>
        </div>

        {/* Main copy block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "34px",
                height: "3px",
                backgroundColor: "#2447F9",
              }}
            />
            <span
              style={{
                fontSize: "18px",
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#2447F9",
              }}
            >
              {eyebrow}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              fontSize: `${headlineSize}px`,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: "-0.038em",
              color: "#0C1220",
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "24px",
              fontWeight: 400,
              lineHeight: 1.45,
              color: "#3E4350",
              maxWidth: "820px",
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer domain bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(12, 18, 32, 0.12)",
            paddingTop: "22px",
            paddingRight: "180px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#2447F9",
              }}
            />
            <span
              style={{
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: "#0C1220",
              }}
            >
              aipaya.com
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "#525A6B",
            }}
          >
            Web · Software · Mobile · AI Automation · AI Video
          </span>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
