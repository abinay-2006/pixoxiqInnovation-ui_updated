import { QRCodeSVG } from "qrcode.react";
import { onImgError, safeImageUrl } from "@/lib/media";

// The card images are used as background templates with their text printed into the
// picture. Each admin-managed value is drawn as HTML on top of its printed position:
// a patch of the card's own background colour hides the printed text, and the current
// value is rendered over it. Coordinates are px in the template images and are
// converted to % / cqw, so everything scales with the card on any screen size.

// The QR code on the card always opens the public visiting card page.
export const QR_URL = "https://www.pixoxiq.com/visiting-card";

const POPPINS = "Poppins, sans-serif";
const ARIAL = "Arial, Helvetica, sans-serif";

const stripUrl = (v: string) => v.replace(/^https?:\/\//i, "").replace(/\/$/, "");
// "+917356436944" -> "+91 73564 36944", the way the card prints it.
const formatPhone = (v: string) => {
  const m = v.replace(/[\s-]/g, "").match(/^\+91(\d{5})(\d{5})$/);
  return m ? `+91 ${m[1]} ${m[2]}` : v;
};

type TextSlot = {
  key: string;
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  weight: number;
  font: string;
  pad?: number;
  center?: boolean;
  format?: (v: string) => string;
};

type FaceSpec = {
  width: number;
  height: number;
  text: TextSlot[];
  qr?: { x: number; y: number; size: number };
  photo?: { x: number; y: number; w: number; h: number; radius: number };
};

export const CARD_FACES: Record<"front" | "back", FaceSpec> = {
  front: {
    width: 1328,
    height: 757,
    text: [
      { key: "name", x: 244, y: 77, w: 1050, h: 65, size: 56, weight: 600, pad: 3, font: POPPINS },
      { key: "designation", x: 244, y: 145, w: 1050, h: 55, size: 44, weight: 400, pad: 3, font: POPPINS },
      { key: "company", x: 300, y: 530, w: 735, h: 69, size: 57, weight: 400, center: true, font: ARIAL },
    ],
    // The founder photo printed in the template (rounded rectangle, measured from the image)
    photo: { x: 37, y: 30, w: 172, h: 208, radius: 9 },
  },
  back: {
    width: 1331,
    height: 747,
    text: [
      { key: "website", x: 838, y: 275, w: 470, h: 60, size: 42, weight: 400, pad: 5, font: POPPINS, format: stripUrl },
      { key: "email", x: 838, y: 352, w: 470, h: 60, size: 42, weight: 400, pad: 5, font: POPPINS },
      { key: "phone", x: 838, y: 429, w: 470, h: 60, size: 42, weight: 400, pad: 5, font: POPPINS, format: formatPhone },
    ],
    qr: { x: 195, y: 279, size: 245 },
  },
};

type Props = {
  side: "front" | "back";
  values?: Record<string, string | null | undefined> | null;
  background?: string;
  /** Uploaded founder photo; when empty the photo printed in the template stays visible */
  photoUrl?: string | null;
};

// Render inside a `position: relative` box that exactly wraps the card image.
const VisitingCardOverlays = ({ side, values, background = "#000", photoUrl }: Props) => {
  const face = CARD_FACES[side];
  const pctX = (v: number) => `${(v / face.width) * 100}%`;
  const pctY = (v: number) => `${(v / face.height) * 100}%`;
  const cqw = (v: number) => `${(v / face.width) * 100}cqw`;

  return (
    <div className="pointer-events-none absolute inset-0" style={{ containerType: "inline-size" }}>
      {face.text.map((t) => {
        const raw = (values?.[t.key] || "").trim();
        if (!raw) return null; // nothing saved: the printed template text stays visible
        const text = t.format ? t.format(raw) : raw;
        const pad = t.pad || 0;
        // Shrink long values so they stay on one line inside their area.
        const size = Math.min(t.size, (t.w - pad * 2) / (text.length * (t.weight >= 600 ? 0.68 : 0.64)));
        return (
          <div
            key={t.key}
            className="absolute flex items-center overflow-hidden whitespace-nowrap text-white"
            style={{
              left: pctX(t.x),
              top: pctY(t.y),
              width: pctX(t.w),
              height: pctY(t.h),
              paddingLeft: cqw(pad),
              paddingRight: cqw(pad),
              justifyContent: t.center ? "center" : "flex-start",
              background,
              fontFamily: t.font,
              fontWeight: t.weight,
              fontSize: cqw(size),
              lineHeight: 1,
            }}
          >
            {text}
          </div>
        );
      })}
      {face.photo && safeImageUrl(photoUrl) && (
        <>
          {/* Hides the printed photo, including its anti-aliased edge, behind the uploaded one */}
          <div
            className="absolute"
            style={{
              left: pctX(face.photo.x - 1),
              top: pctY(face.photo.y - 1),
              width: pctX(face.photo.w + 2),
              height: pctY(face.photo.h + 2),
              background,
            }}
          />
          <img
            src={safeImageUrl(photoUrl)}
            alt=""
            onError={onImgError}
            draggable={false}
            className="absolute select-none"
            style={{
              left: pctX(face.photo.x),
              top: pctY(face.photo.y),
              width: pctX(face.photo.w),
              height: pctY(face.photo.h),
              objectFit: "cover",
              borderRadius: cqw(face.photo.radius),
            }}
          />
        </>
      )}
      {face.qr && (
        <div
          className="absolute bg-white"
          style={{
            left: pctX(face.qr.x),
            top: pctY(face.qr.y),
            width: pctX(face.qr.size),
            height: pctY(face.qr.size),
            padding: cqw(10),
          }}
        >
          <QRCodeSVG value={QR_URL} level="M" marginSize={0} style={{ display: "block", width: "100%", height: "100%" }} />
        </div>
      )}
    </div>
  );
};

export default VisitingCardOverlays;
