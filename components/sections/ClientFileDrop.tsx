"use client";

import { Upload } from "lucide-react";
import { useState } from "react";
import { portal } from "@/content/portal";

const { upload } = portal.dashboard;

export function ClientFileDrop() {
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);

  function addFiles(files: FileList | null) {
    if (!files?.length) return;
    const names = Array.from(files, (file) => file.name);
    setFileNames((previous) => [...previous, ...names]);
  }

  return (
    <>
      <label
        className="grid min-h-32 cursor-pointer place-items-center gap-2 rounded-card border border-dashed border-turquoise/70 bg-mist/45 px-4 py-6 text-center text-sm font-semibold text-turquoise focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-turquoise hover:bg-mist data-[dragging=true]:bg-mist"
        data-dragging={dragging}
        onDragOver={(event) => {
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(event.dataTransfer.files);
        }}
      >
        <Upload size={22} aria-hidden />
        <span>{upload.hint}</span>
        <input
          type="file"
          multiple
          className="sr-only"
          aria-describedby="client-upload-preview-note"
          onChange={(event) => {
            addFiles(event.currentTarget.files);
            event.currentTarget.value = "";
          }}
        />
      </label>
      <p id="client-upload-preview-note" className="mt-3 text-sm text-muted">
        {upload.note}
      </p>
      <div aria-live="polite">
        {fileNames.length > 0 && (
          <ul
            className="mt-3 divide-y divide-line border-y border-line text-sm"
            role="list"
          >
            {fileNames.map((name, index) => (
              <li key={index} className="py-2 [overflow-wrap:anywhere]">
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
