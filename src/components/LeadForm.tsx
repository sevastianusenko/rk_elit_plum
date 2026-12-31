"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { LineIcon } from "@/components/LineIcon";
import { business, smsHref, telHref } from "@/lib/business";

// Only the phone number is required (Seva, 2026-12-30: "make it simpler"). Address and email are optional, and the
// note under the button sends emergencies to the phone (both asked for by the client, 2026-12-30).
// The form also works when the page's scripts don't run: it is a plain POST to /api/lead, which answers with a page
// (/request-sent or /request-problem). Before that an old Safari just reloaded the page and the request was lost.

const MAX_PHOTOS = 5;
const MAX_TOTAL_BYTES = 3.8 * 1024 * 1024; // a little under the server's 4 MB

type Photo = { file: File; url: string };
type Status = { kind: "idle" | "adding" | "sending" | "sent" | "error"; message?: string };

const size = (files: File[]) => files.reduce((sum, f) => sum + f.size, 0);

// Re-encodes a photo on a canvas: smaller upload, and the GPS and other metadata from the phone are dropped.
async function compress(file: File, maxSide = 1600, quality = 0.8): Promise<File> {
  if (!file.type.startsWith("image/")) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob) return file;
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([blob], name, { type: "image/jpeg" });
  } catch {
    // HEIC and other formats the browser cannot decode are sent as they are.
    return file;
  }
}

// A request must never fail because of its photos: shrink them more, then leave out the largest.
async function fit(files: File[]): Promise<File[]> {
  if (size(files) <= MAX_TOTAL_BYTES) return files;
  const out = await Promise.all(files.map((f) => compress(f, 1100, 0.65)));
  while (size(out) > MAX_TOTAL_BYTES) {
    const largest = out.reduce((a, f, i) => (f.size > out[a].size ? i : a), 0);
    out.splice(largest, 1);
  }
  return out;
}

const never = () => () => {};

export function LeadForm() {
  // False in the server's HTML and wherever scripts don't run. Photos need scripts (they are shrunk before sending).
  const ready = useSyncExternalStore(never, () => true, () => false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [phoneError, setPhoneError] = useState(false);
  const phoneRef = useRef<HTMLInputElement>(null);

  async function addPhotos(picked: File[]) {
    if (!picked.length) return;
    setStatus({ kind: "adding" });
    const files = await Promise.all(picked.slice(0, MAX_PHOTOS - photos.length).map((f) => compress(f)));
    setPhotos((prev) => [...prev, ...files.map((file) => ({ file, url: URL.createObjectURL(file) }))]);
    setStatus({ kind: "idle" });
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(photos[index].url);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("phone")).replace(/\D/g, "").length < 7) {
      setPhoneError(true);
      setStatus({ kind: "idle" });
      phoneRef.current?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    const send = async (files: File[]) => {
      data.delete("photos");
      files.forEach((f) => data.append("photos", f));
      return fetch("/api/lead", { method: "POST", body: data, headers: { Accept: "application/json" } });
    };
    try {
      data.set("page", window.location.pathname);
      let files = await fit(photos.map((p) => p.file));
      let res = await send(files);
      if (res.status === 413 && files.length) {
        files = [];
        res = await send(files);
      }
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) {
        setStatus({ kind: "error", message: body.message ?? "The form didn't go through." });
        return;
      }
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setStatus({ kind: "sent", message: files.length < photos.length ? "Some photos were too large to send." : undefined });
    } catch {
      setStatus({ kind: "error", message: "The form didn't go through. Check your connection." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="form form-sent" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <h3>We got your request</h3>
        <p>We&apos;ll call or text you back at the number you left.</p>
        <p>
          {status.message ? `${status.message} You can text them to ` : "Need to add something? Text "}
          <a href={smsHref}>{business.phone.display}</a>.
        </p>
      </div>
    );
  }

  const busy = status.kind === "sending" || status.kind === "adding";

  return (
    <form
      className="form form-short"
      action="/api/lead"
      method="post"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      noValidate={ready}
    >
      <div className="field">
        <label htmlFor="lead-phone">Your phone number</label>
        <input
          ref={phoneRef}
          id="lead-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          required
          maxLength={30}
          aria-invalid={phoneError}
          aria-describedby={phoneError ? "lead-phone-error" : undefined}
          onChange={() => setPhoneError(false)}
        />
        {phoneError && (
          <p className="field-error" id="lead-phone-error" role="alert">
            Add your phone number so we can call you back.
          </p>
        )}
      </div>
      <div className="field">
        <label htmlFor="lead-message">What&apos;s going on?</label>
        <textarea id="lead-message" name="message" maxLength={3000} placeholder="Your name, and what's leaking or clogged" />
      </div>
      <div className="field-pair">
        <div className="field">
          <label htmlFor="lead-address">Address <small>(optional)</small></label>
          <input id="lead-address" name="address" type="text" autoComplete="address-line1" maxLength={160} placeholder="Street, town or ZIP" />
        </div>
        <div className="field">
          <label htmlFor="lead-email">Email <small>(optional)</small></label>
          <input id="lead-email" name="email" type="email" autoComplete="email" maxLength={120} />
        </div>
      </div>
      {ready && (
        <div className="files">
          {photos.length < MAX_PHOTOS && (
            <label className="files-btn">
              <LineIcon name="camera" />
              {photos.length ? "Add more photos" : "Add photos"}
              <input
                className="sr-only"
                type="file"
                accept="image/*"
                multiple
                disabled={busy}
                onChange={(e) => {
                  const picked = Array.from(e.currentTarget.files ?? []);
                  e.currentTarget.value = "";
                  void addPhotos(picked);
                }}
              />
            </label>
          )}
          {photos.length > 0 && (
            <div className="thumbs">
              {photos.map((p, i) => (
                <div className="thumb" key={p.url}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a picked file */}
                  <img src={p.url} alt={`Photo ${i + 1}`} />
                  <button type="button" disabled={busy} onClick={() => removePhoto(i)} aria-label={`Remove photo ${i + 1}`}>×</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {/* Spam trap: people don't see this field, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        {/* A name no browser autofills (a "company" field can get filled by Chrome and drop a real lead). */}
        <label htmlFor="lead-hp">Leave this empty</label>
        <input id="lead-hp" name="leave_empty" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === "error" && (
        <p className="status error" role="alert">
          {status.message} Try again, or text <a href={smsHref}>{business.phone.display}</a>.
        </p>
      )}
      <div className="form-foot">
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {status.kind === "sending" ? "Sending…" : status.kind === "adding" ? "Adding photos…" : "Send"}
        </button>
        <p className="form-note">Goes straight to our inbox. A text is faster.</p>
      </div>
      <div className="form-urgent">
        <p>
          <b>Emergency? Call us.</b>
          Don&apos;t wait for a reply to this form.
        </p>
        <a href={telHref}>
          <LineIcon name="call" />
          {business.phone.display}
        </a>
      </div>
    </form>
  );
}
