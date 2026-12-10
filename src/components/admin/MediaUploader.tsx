'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Crop, Upload } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type AspectPreset = {
  label: string;
  ratio: number | null;
};

const PRESETS: AspectPreset[] = [
  { label: 'Hero Portrait (4:5)', ratio: 4 / 5 },
  { label: 'Gallery Frame (3:4)', ratio: 3 / 4 },
  { label: 'Project Cover (16:9)', ratio: 16 / 9 },
  { label: 'Avatar Square (1:1)', ratio: 1 },
  { label: 'Original', ratio: null },
];

export function MediaUploader() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [preset, setPreset] = useState<AspectPreset>(PRESETS[0]);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState('');

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setStatus('');
  }

  async function handleUpload() {
    if (!file || !previewUrl) return;
    setUploading(true);
    setStatus('Memproses & mengunggah...');

    try {
      const img = new Image();
      img.src = previewUrl;
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
      });

      const canvas = canvasRef.current ?? document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas not supported');

      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (preset.ratio) {
        const imgRatio = img.width / img.height;
        if (imgRatio > preset.ratio) {
          sw = img.height * preset.ratio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / preset.ratio;
          sy = (img.height - sh) / 2;
        }
      }

      const maxWidth = 1200;
      const scale = sw > maxWidth ? maxWidth / sw : 1;
      canvas.width = Math.round(sw * scale);
      canvas.height = Math.round(sh * scale);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

      const mimeType = file.type === 'image/png' ? 'image/png' : 'image/webp';
      const ext = mimeType === 'image/png' ? 'png' : 'webp';

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, mimeType, 0.9)
      );
      if (!blob) throw new Error('Gagal memproses gambar');

      const supabase = createClient();
      const fileName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}.${ext}`;
      const storagePath = `uploads/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(storagePath, blob, { contentType: mimeType, upsert: false });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from('media').getPublicUrl(storagePath);

      await supabase.from('media').insert({
        file_name: file.name,
        storage_path: storagePath,
        public_url: publicUrl,
        mime_type: mimeType,
        size_bytes: blob.size,
      });

      setStatus('Berhasil diunggah!');
      setFile(null);
      setPreviewUrl(null);
      router.refresh();
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Gagal mengunggah.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          Upload & Crop Gambar
        </h2>
        <Crop className="h-4 w-4 text-[#22D3EE]" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-6 text-center transition-colors hover:border-[#22D3EE]/50">
          <Upload className="h-5 w-5 text-[#22D3EE]" />
          <span className="mt-2 text-xs font-medium text-white">
            {file ? file.name : 'Pilih gambar (PNG / JPG / WebP)'}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        <div className="space-y-2">
          <span className="text-xs font-mono text-slate-400">
            Pilih Rasio Crop Posisi:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPreset(p)}
                className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                  preset.label === p.label
                    ? 'bg-[#22D3EE] font-semibold text-[#0B1120]'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:border-white/30'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {previewUrl && (
        <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
          <img
            src={previewUrl}
            alt="Preview"
            className="h-28 w-28 rounded-xl border border-white/10 object-cover"
          />
          <button
            type="button"
            onClick={handleUpload}
            disabled={uploading}
            className="rounded-xl bg-[#22D3EE] px-5 py-2.5 text-xs font-semibold text-[#0B1120] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {uploading ? 'Mengunggah...' : `Crop (${preset.label}) & Upload`}
          </button>
        </div>
      )}

      {status && <p className="text-xs text-[#22D3EE]">{status}</p>}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
