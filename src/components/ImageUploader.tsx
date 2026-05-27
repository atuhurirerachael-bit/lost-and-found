import { useRef, useState } from "react";
import { Camera, Upload, X } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  value: File | null;
  onChange: (file: File | null) => void;
};

export function ImageUploader({ value, onChange }: Props) {
  const ref = useRef<HTMLInputElement>(null);
  const camRef = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const preview = value ? URL.createObjectURL(value) : null;

  return (
    <div>
      {preview ? (
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
          <img src={preview} alt="preview" className="absolute inset-0 h-full w-full object-cover" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-2 right-2 h-9 w-9 rounded-full bg-background/90 grid place-items-center"
          >
            <X size={16} />
          </button>
        </div>
      ) : (
        <motion.div
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault(); setDrag(false);
            const f = e.dataTransfer.files?.[0];
            if (f) onChange(f);
          }}
          animate={{ scale: drag ? 1.01 : 1 }}
          className={`aspect-[4/3] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 ${
            drag ? "border-primary bg-accent" : "border-border bg-secondary"
          }`}
        >
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => ref.current?.click()}
              className="h-12 w-12 rounded-full bg-card grid place-items-center shadow-sm"
              aria-label="Upload"
            >
              <Upload size={20} />
            </button>
            <button
              type="button"
              onClick={() => camRef.current?.click()}
              className="h-12 w-12 rounded-full bg-card grid place-items-center shadow-sm"
              aria-label="Camera"
            >
              <Camera size={20} />
            </button>
          </div>
          <p className="text-xs text-muted-foreground">Tap or drop image</p>
        </motion.div>
      )}
      <input
        ref={ref}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
      <input
        ref={camRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={(e) => onChange(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
