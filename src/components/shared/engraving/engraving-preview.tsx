"use client";

import type { Ref } from "react";

import {
  ENGRAVING_DESIGN_WIDTH,
  getEngravingFont,
} from "@/lib/config/engraving";
import { cn } from "@/lib/utils";
import type { EngravingDesign } from "@/types/engraving";

export function EngravingPreview({
  design,
  className,
  canvasRef,
}: {
  design: EngravingDesign | null;
  className?: string;
  canvasRef?: Ref<HTMLDivElement>;
}) {
  const layers =
    design?.mode === "text"
      ? design.layers.filter((layer) => layer.text.trim().length > 0)
      : [];

  return (
    <div
      ref={canvasRef}
      className={cn(
        "relative aspect-square w-full overflow-hidden bg-white",
        className,
      )}
      style={{ containerType: "inline-size" }}
    >
      {design?.mode === "image" ? (
        design.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={design.image.url}
            alt="Desain ukiran"
            className="absolute inset-0 h-full w-full object-contain p-[8%]"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-neutral-400"
              style={{ fontSize: "3.2cqw" }}
            >
              Upload gambar ukiran
            </span>
          </div>
        )
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ gap: "2.5cqw", padding: "8%" }}
        >
          {layers.length === 0 ? (
            <span
              className="text-neutral-400"
              style={{ fontSize: "3.2cqw" }}
            >
              Preview ukiran
            </span>
          ) : (
            layers.map((layer) => {
              const font = getEngravingFont(layer.font);

              return (
                <div
                  key={layer.id}
                  className="w-full break-words whitespace-pre-wrap"
                  style={{
                    fontFamily: `var(${font.variable})`,
                    fontSize: `${
                      (layer.size / ENGRAVING_DESIGN_WIDTH) * 100
                    }cqw`,
                    lineHeight: 1.15,
                    textAlign: layer.align,
                    color: "#1a1a1a",
                  }}
                >
                  {layer.text}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
