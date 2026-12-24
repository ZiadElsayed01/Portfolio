import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Loader2, Upload, X } from "lucide-react";
import { useId, useRef, useState, type DragEvent, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ConfirmDialog } from "@/features/admin/components/confirm-dialog";
import { imageSrc } from "@/lib/api/client";
import { UPLOAD_KEY, uploadPicture } from "@/lib/image-upload";

type Source = File | string;

async function toBlob(source: Source): Promise<Blob> {
  if (typeof source !== "string") return source;
  const response = await fetch(source);
  if (!response.ok) throw new Error("Could not read the built-in picture.");
  return response.blob();
}

/** Uploads one picture after another and keeps the ones that worked. */
function useUpload(onUploaded: (urls: string[]) => void) {
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  const upload = useMutation({
    mutationKey: UPLOAD_KEY,
    mutationFn: async (sources: Source[]) => {
      const urls: string[] = [];
      const failed: string[] = [];
      for (const [index, source] of sources.entries()) {
        setProgress(`Uploading ${index + 1} of ${sources.length}…`);
        try {
          urls.push(await uploadPicture(await toBlob(source)));
        } catch (err) {
          const name = typeof source === "string" ? `Picture ${index + 1}` : source.name;
          failed.push(`${name}: ${err instanceof Error ? err.message : "upload failed"}`);
        }
      }
      return { urls, failed };
    },
  });

  function start(sources: Source[]) {
    if (!sources.length || upload.isPending) return;
    setError("");
    // Skipped if the form was closed meanwhile, so it cannot land in another one.
    upload.mutate(sources, {
      onSuccess: ({ urls, failed }) => {
        if (urls.length) onUploaded(urls);
        setError(failed.join(" "));
      },
    });
  }

  return { start, busy: upload.isPending, progress, error };
}

function DropZone({
  multiple,
  busy,
  progress,
  onFiles,
  label,
}: {
  multiple?: boolean;
  busy: boolean;
  progress: string;
  onFiles: (files: File[]) => void;
  label: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  function drop(event: DragEvent) {
    event.preventDefault();
    setOver(false);
    const files = [...event.dataTransfer.files].filter((file) => file.type.startsWith("image/"));
    onFiles(multiple ? files : files.slice(0, 1));
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
      className={
        "flex flex-wrap items-center gap-3 rounded-lg border border-dashed p-3 " +
        (over ? "border-primary bg-primary/5" : "border-input")
      }
    >
      <input
        ref={input}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        multiple={multiple}
        hidden
        onChange={(event) => {
          onFiles([...(event.target.files ?? [])]);
          // Lets the same file be picked again after removing it.
          event.target.value = "";
        }}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={busy}
        onClick={() => input.current?.click()}
        aria-label={label}
      >
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />}
        Upload
      </Button>
      <p aria-live="polite" className="text-xs text-muted-foreground">
        {busy ? progress : `Or drop ${multiple ? "pictures" : "a picture"} here.`}
      </p>
    </div>
  );
}

function UrlInput({ label, onAdd }: { label: string; onAdd: (url: string) => void }) {
  const [url, setUrl] = useState("");

  function add() {
    if (!url.trim()) return;
    onAdd(url.trim());
    setUrl("");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    add();
  }

  return (
    <div className="flex gap-2">
      <Input
        type="url"
        value={url}
        aria-label={label}
        placeholder="Or paste an image URL"
        onChange={(event) => setUrl(event.target.value)}
        onKeyDown={onKeyDown}
        onBlur={add}
      />
      <Button type="button" variant="outline" size="sm" className="h-9" onClick={add}>
        Add
      </Button>
    </div>
  );
}

/** Shown when the site is still using the pictures that ship with its code. */
function BuiltIn({
  images,
  busy,
  onCopy,
}: {
  images: string[];
  busy: boolean;
  /** Leave out where there is nothing to edit in the copy. */
  onCopy?: (() => void) | undefined;
}) {
  return (
    <div className="space-y-2 rounded-lg bg-muted p-3">
      <p className="text-xs text-muted-foreground">
        The site is showing {images.length === 1 ? "a built-in picture" : "built-in pictures"}.
        Anything you upload here replaces {images.length === 1 ? "it" : "all of them"}.
      </p>
      <div className="flex flex-wrap gap-2">
        {images.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Built-in picture ${index + 1}`}
            loading="lazy"
            className="h-14 w-24 rounded-md border border-border object-cover"
          />
        ))}
      </div>
      {onCopy ? (
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={onCopy}>
          {images.length === 1 ? "Keep it" : "Keep them"} and edit
        </Button>
      ) : null}
    </div>
  );
}

/** One picture, such as the banner. */
export function ImageField({
  label,
  value,
  onChange,
  builtIn,
  copyable = true,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  builtIn?: string | undefined;
  /** Offers to copy the built-in picture into storage. */
  copyable?: boolean;
}) {
  const id = useId();
  const { start, busy, progress, error } = useUpload(([url]) => onChange(url ?? ""));

  return (
    <div role="group" aria-labelledby={id} className="space-y-2">
      <Label id={id}>{label}</Label>
      {value ? (
        <div className="relative w-fit">
          <img
            src={imageSrc(value)}
            alt={`${label} preview`}
            className="h-36 max-w-full rounded-lg border border-border object-cover"
          />
          <ConfirmDialog
            title={`Remove ${label.toLowerCase()}?`}
            description="The change takes effect when you save."
            confirmLabel="Remove"
            cancelLabel="Keep it"
            onConfirm={() => onChange("")}
            trigger={
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="absolute top-2 right-2 size-7"
                aria-label={`Remove ${label}`}
              >
                <X className="size-4" />
              </Button>
            }
          />
        </div>
      ) : builtIn ? (
        <BuiltIn
          images={[builtIn]}
          busy={busy}
          onCopy={copyable ? () => start([builtIn]) : undefined}
        />
      ) : null}
      <DropZone
        busy={busy}
        progress={progress}
        onFiles={start}
        label={`Upload ${label.toLowerCase()}`}
      />
      <UrlInput label={`${label} URL`} onAdd={onChange} />
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** A gallery: add several pictures, remove them and change their order. */
export function ImageListField({
  label,
  value,
  onChange,
  builtIn = [],
}: {
  label: string;
  value: string[];
  /** Gets the latest list, because uploads finish after other edits. */
  onChange: (update: (current: string[]) => string[]) => void;
  builtIn?: string[] | undefined;
}) {
  const id = useId();
  const add = (urls: string[]) => onChange((current) => [...current, ...urls]);
  const { start, busy, progress, error } = useUpload(add);

  function move(from: number, to: number) {
    onChange((current) => {
      const next = [...current];
      next.splice(to, 0, ...next.splice(from, 1));
      return next;
    });
  }

  return (
    <div role="group" aria-labelledby={id} className="space-y-2">
      <Label id={id}>{label}</Label>
      {value.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {value.map((url, index) => (
            <li key={`${url}-${index}`} className="overflow-hidden rounded-lg border border-border">
              <img
                src={imageSrc(url)}
                alt={`${label} ${index + 1}`}
                loading="lazy"
                className="aspect-video w-full bg-muted object-cover"
              />
              <div className="flex items-center justify-between p-1">
                <div className="flex">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    disabled={index === 0}
                    aria-label={`Move ${label} ${index + 1} earlier`}
                    onClick={() => move(index, index - 1)}
                  >
                    <ArrowLeft className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    disabled={index === value.length - 1}
                    aria-label={`Move ${label} ${index + 1} later`}
                    onClick={() => move(index, index + 1)}
                  >
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
                <ConfirmDialog
                  title={`Remove picture ${index + 1}?`}
                  description={`It leaves ${label.toLowerCase()} when you save.`}
                  confirmLabel="Remove"
                  cancelLabel="Keep it"
                  onConfirm={() => onChange((current) => current.filter((_, i) => i !== index))}
                  trigger={
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      aria-label={`Remove ${label} ${index + 1}`}
                    >
                      <X className="size-4 text-destructive" />
                    </Button>
                  }
                />
              </div>
            </li>
          ))}
        </ul>
      ) : builtIn.length ? (
        <BuiltIn images={builtIn} busy={busy} onCopy={() => start(builtIn)} />
      ) : null}
      <DropZone
        multiple
        busy={busy}
        progress={progress}
        onFiles={start}
        label={`Upload ${label.toLowerCase()}`}
      />
      <UrlInput label={`${label} URL`} onAdd={(url) => add([url])} />
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
