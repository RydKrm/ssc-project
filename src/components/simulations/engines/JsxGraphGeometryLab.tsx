"use client";

import { useEffect, useId, useRef, useState } from "react";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { toBanglaDigits } from "@/lib/utils";

export function JsxGraphGeometryLab() {
  const rawId = useId();
  const boardId = `jxg-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const boardRef = useRef<{ remove?: () => void } | null>(null);
  const [angleDeg, setAngleDeg] = useState(90);
  const [centralDeg, setCentralDeg] = useState(180);

  useEffect(() => {
    let active = true;
    let createdBoard: { remove?: () => void } | null = null;

    async function initBoard() {
      const JXG = await import("jsxgraph");
      if (!active) return;

      const board = JXG.JSXGraph.initBoard(boardId, {
        boundingbox: [-5, 5, 5, -5],
        axis: true,
        showCopyright: false,
        showNavigation: false,
        keepaspectratio: true,
      });
      createdBoard = board as unknown as { remove?: () => void };
      boardRef.current = createdBoard;

      const O = board.create("point", [0, 0], {
        name: "O",
        fixed: true,
        color: "#64748b",
        size: 3,
      });
      const circle = board.create("circle", [O, 3.4], {
        strokeColor: "#2563eb",
        strokeWidth: 2,
      });

      const A = board.create("glider", [-3.4, 0, circle], {
        name: "A",
        color: "#10b981",
        size: 4,
      });
      const B = board.create("glider", [3.4, 0, circle], {
        name: "B",
        color: "#10b981",
        size: 4,
      });
      const C = board.create("glider", [0, 3.4, circle], {
        name: "C",
        color: "#f59e0b",
        size: 4,
      });

      board.create("polygon", [A, B, C], {
        borders: { strokeColor: "#2563eb", strokeWidth: 2 },
        fillColor: "#2563eb",
        fillOpacity: 0.08,
      });

      board.create("segment", [O, A], { strokeColor: "#f59e0b", dash: 2 });
      board.create("segment", [O, B], { strokeColor: "#f59e0b", dash: 2 });

      const inscribed = board.create("angle", [A, C, B], {
        name: "∠ACB",
        radius: 0.75,
        color: "#10b981",
      });
      const central = board.create("angle", [A, O, B], {
        name: "∠AOB",
        radius: 0.65,
        color: "#f59e0b",
      });

      const updateAngles = () => {
        const valC = (inscribed.Value() * 180) / Math.PI;
        const valO = (central.Value() * 180) / Math.PI;
        setAngleDeg(Math.round(valC));
        setCentralDeg(Math.round(valO));
      };

      board.on("update", updateAngles);
      updateAngles();
    }

    initBoard();

    return () => {
      active = false;
      if (createdBoard && typeof createdBoard.remove === "function") {
        createdBoard.remove();
      }
    };
  }, [boardId]);

  return (
    <SimulationFrame
      title="JSXGraph ইন্টারেক্টিভ জ্যামিতি বোর্ড (বৃত্তস্থ ও কেন্দ্রস্থ কোণ)"
      subtitle="বৃত্তের পরিধির ওপর A, B ও C বিন্দুগুলো টেনে সরিয়ে SSC উপপাদ্য (কেন্দ্রস্থ কোণ বৃত্তস্থ কোণের দ্বিগুণ) যাচাই করুন।"
      badge="ইঞ্জিন ৩ · JSXGraph Geometry"
      telemetry={[
        { label: "বৃত্তস্থ কোণ (∠ACB)", value: `${toBanglaDigits(angleDeg)}°`, highlight: true },
        { label: "কেন্দ্রস্থ কোণ (∠AOB)", value: `${toBanglaDigits(centralDeg)}°`, highlight: true },
        { label: "বৈশিষ্ট্য", value: "A, B, C টেনে সরানো যায়" },
      ]}
    >
      <div id={boardId} className="jxgbox mx-auto h-80 w-full max-w-xl" />
    </SimulationFrame>
  );
}
