"use client";

import Image from "next/image";
import { useState } from "react";
import { full, thumb, type WorkImage } from "@/lib/works";

export default function WorkArt({ images }: { images: WorkImage[] }) {
  const [i, setI] = useState(0);
  const img = images[i];
  return (
    <div className="work__art">
      <Image key={img.file} src={full(img.file)} alt={img.alt} width={img.w} height={img.h} priority sizes="(max-width: 900px) 90vw, 55vw" />
      {images.length > 1 && (
        <div className="work__views" style={{ marginTop: 18 }} role="group" aria-label="Views of this work">
          {images.map((v, n) => (
            <button key={v.file} className={n === i ? "is-on" : ""} aria-pressed={n === i} aria-label={`View ${n + 1}`} onClick={() => setI(n)}>
              <Image src={thumb(v.file)} alt="" width={v.w} height={v.h} sizes="64px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
