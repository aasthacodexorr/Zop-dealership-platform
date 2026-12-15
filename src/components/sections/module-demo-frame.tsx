"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { ModuleDemoSceneContent } from "@/components/sections/module-demo-scenes";
import type { DemoScene } from "@/types";

interface ModuleDemoFrameProps {
  title: string;
  scenes: DemoScene[];
}

export function ModuleDemoFrame({ title, scenes }: ModuleDemoFrameProps) {
  const [activeScene, setActiveScene] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const modalRef = useRef<HTMLDialogElement>(null);
  const expandBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    if (expanded) {
      if (!modal.open) {
        modal.showModal();
      }
    } else if (modal.open) {
      modal.close();
    }
  }, [expanded]);

  const renderFrame = (inModal: boolean) => (
    <div
      className={`demo-frame bg-white text-[#132337] rounded-[19px] max-[760px]:rounded-[14px] overflow-hidden tracking-[-0.022em] leading-[1.4] ${
        inModal ? "shadow-none" : "shadow-[0_0_0_1px_#ffffff31,0_26px_68px_#0004]"
      }`}
    >
      <div
        className={`demo-top bg-[#172a41] text-white flex items-center gap-[12px] py-[12px] px-[4%] text-[1rem] ${
          inModal ? "sticky top-0 z-[2]" : ""
        }`}
      >
        <img src="/images/icon.png" alt="" className="w-[26px] h-[26px]" />
        <b>{title}</b>
        <small className="text-[#cfdeef] text-[0.875rem] ml-auto">Mockup</small>
        <button
          ref={!inModal ? expandBtnRef : undefined}
          type="button"
          aria-label={inModal ? "Close example" : "Enlarge example"}
          onClick={() => {
            setExpanded(!inModal);
            if (inModal) {
              requestAnimationFrame(() => expandBtnRef.current?.focus({ preventScroll: true }));
            }
          }}
          className="rounded-[8px] p-[8px] grid place-items-center bg-[#ffffff14] hover:bg-[#ffffff29]"
        >
          <Icon name={inModal ? "x" : "zoom"} />
        </button>
      </div>

      <div className="demo-body pt-[4.5%] px-[5%] pb-[5%] bg-white">
        <div
          className="demo-switch flex items-center p-[4px] bg-[#eff3f8] border border-[#ebeff6] rounded-[11px] gap-[3px] mb-[4.5%]"
          role="group"
          aria-label="Product examples"
        >
          {scenes.map((scene, idx) => {
            const pressed = activeScene === idx;
            return (
              <button
                key={scene.label}
                type="button"
                aria-controls={`scene-${idx}`}
                aria-pressed={pressed}
                onClick={() => setActiveScene(idx)}
                className={`flex-1 min-h-[37px] py-[5px] px-[3px] rounded-[7px] text-[0.915rem] font-bold tracking-[-0.022em] ${
                  pressed
                    ? "bg-white shadow-[0_1px_4px_#142f5124] text-[#1155b1]"
                    : "text-[#52657b] hover:text-[#073e90]"
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>

        {scenes.map((scene, idx) => (
          <div
            key={scene.label}
            id={inModal ? undefined : `scene-${idx}`}
            className={`demo-pane flex flex-col justify-center ${
              inModal ? "min-h-0" : "min-h-[265px]"
            } [&_small]:block [&_small]:text-[0.875rem] [&_small]:text-[#596a80] [&_small]:tracking-[-0.01em] [&_strong]:text-[1.11rem] [&_strong]:tracking-[-0.033em]`}
            role="group"
            aria-label={scene.ariaLabel}
            hidden={activeScene !== idx}
          >
            <ModuleDemoSceneContent kind={scene.kind} />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="demo-host min-w-0 max-[760px]:w-full">{renderFrame(false)}</div>

      <dialog
        ref={modalRef}
        id="demo-view"
        aria-label="Interactive mockup"
        className="w-[min(92vw,810px)] bg-transparent overflow-auto rounded-[17px]"
        onClose={() => {
          setExpanded(false);
          expandBtnRef.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          const modal = modalRef.current;
          if (!modal || e.target !== modal) return;
          const r = modal.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          ) {
            setExpanded(false);
          }
        }}
      >
        {expanded && renderFrame(true)}
      </dialog>
    </>
  );
}
