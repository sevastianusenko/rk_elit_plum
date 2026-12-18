"use client";

import { useRef, useState } from "react";
import { business, smsHref } from "@/lib/business";

const MAX_PHOTOS = 5;
const MAX_SIDE = 1600;

type Photo = { file: File; url: string };
type Status = { kind: "idle" | "sending" | "sent" | "error"; message?: string };

// Re-encodes a photo on a canvas: smaller upload, and the GPS and other metadata from the phone are dropped.
async function compress(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.8));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    // HEIC and other formats the browser cannot decode are sent as they are.
    return file;
  }
}

export function LeadForm() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  async function addPhotos(list: FileList | null) {
    if (!list) return;
    const room = MAX_PHOTOS - photos.length;
    const picked = Array.from(list).slice(0, room);
    const ready = await Promise.all(picked.map(compress));
    setPhotos((prev) => [...prev, ...ready.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
  }

  function removePhoto(index: number) {
    setPhotos((prev) => {
      URL.revokeObjectURL(prev[index].url);
      return prev.filter((_, i) => i !== index);
    });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.delete("photos");
    data.set("page", window.location.pathname);
    photos.forEach((p) => data.append("photos", p.file));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", { method: "POST", body: data });
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) {
        setStatus({ kind: "error", message: body.message ?? "The form didn't go through." });
        return;
      }
      setStatus({ kind: "sent", message: body.message });
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
      formRef.current?.reset();
    } catch {
      setStatus({ kind: "error", message: "The form didn't go through. Check your connection." });
    }
  }

  const sending = status.kind === "sending";

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="lead-name">Name</label>
        <input id="lead-name" name="name" autoComplete="name" required maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="lead-phone">Phone</label>
        <input id="lead-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={30} />
      </div>
      <div className="field">
        <label htmlFor="lead-town">Town or ZIP <small>(optional)</small></label>
        <input id="lead-town" name="town" autoComplete="postal-code" maxLength={60} />
      </div>
      <div className="field">
        <label htmlFor="lead-email">Email <small>(optional)</small></label>
        <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={120} />
      </div>
      <div className="field full">
        <label htmlFor="lead-message">What&apos;s going on?</label>
        <textarea id="lead-message" name="message" required maxLength={3000} placeholder="Where is the leak or problem, and since when?" />
      </div>
      <div className="field full">
        <span className="label" id="lead-photos-label">Photos <small>(up to {MAX_PHOTOS})</small></span>
        <div className="files">
          {photos.length < MAX_PHOTOS && (
            <label className="files-btn">
              Add photos
              <input
                className="sr-only"
                type="file"
                name="photos"
                accept="image/*"
                multiple
                aria-labelledby="lead-photos-label"
                onChange={(e) => {
                  void addPhotos(e.currentTarget.files);
                  e.currentTarget.value = "";
                }}
              />
            </label>
          )}
          <div className="thumbs">
            {photos.map((p, i) => (
              <div className="thumb" key={p.url}>
                {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a picked file */}
                <img src={p.url} alt={`Photo ${i + 1}`} />
                <button type="button" onClick={() => removePhoto(i)} aria-label={`Remove photo ${i + 1}`}>×</button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Spam trap: people don't see this field, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        {/* A name no browser autofills (a "company" field can get filled by Chrome and drop a real lead). */}
        <label htmlFor="lead-hp">Leave this empty</label>
        <input id="lead-hp" name="leave_empty" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === "sent" && <p className="status" role="status">{status.message ?? "Sent. We'll get back to you."}</p>}
      {status.kind === "error" && (
        <p className="status error" role="alert">
          {status.message} You can also text <a href={smsHref}>{business.phone.display}</a>.
        </p>
      )}
      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send"}
        </button>
        <p className="form-note">Goes straight to our inbox. A text is faster.</p>
      </div>
    </form>
  );
}
