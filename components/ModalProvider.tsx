"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { GraduationCap, Rocket } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { AcademyDiscoveryForm } from "@/components/forms/AcademyDiscoveryForm";
import { VentureApplicationForm } from "@/components/forms/VentureApplicationForm";

export type ModalKind = "academy" | "venture";
type State = { kind: ModalKind; prefill: Record<string, string>; key: number } | null;
type Ctx = { openModal: (kind: ModalKind, prefill?: Record<string, string>) => void };

const ModalContext = createContext<Ctx | null>(null);

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModals must be used inside <ModalProvider>");
  return ctx;
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(null);
  const openModal = useCallback(
    (kind: ModalKind, prefill: Record<string, string> = {}) => setState({ kind, prefill, key: Date.now() }),
    []
  );
  const close = useCallback(() => setState(null), []);

  return (
    <ModalContext.Provider value={{ openModal }}>
      {children}
      <Modal
        open={state?.kind === "academy"}
        onClose={close}
        icon={<GraduationCap className="h-5 w-5" />}
        title="Book an Academy Discovery Call"
        description="A free 30-minute call with a learning advisor to map your child's personalised pathway."
      >
        {state?.kind === "academy" && <AcademyDiscoveryForm key={state.key} prefill={state.prefill} onDone={close} />}
      </Modal>
      <Modal
        open={state?.kind === "venture"}
        onClose={close}
        icon={<Rocket className="h-5 w-5" />}
        title="Apply for Venture Incubation / Co-Working"
        description="Join the next incubation cohort, reserve a Hub membership, or request a mentor match."
      >
        {state?.kind === "venture" && <VentureApplicationForm key={state.key} prefill={state.prefill} onDone={close} />}
      </Modal>
    </ModalContext.Provider>
  );
}

/** Small client button that opens one of the global modals; usable from server components. */
export function OpenModalButton({
  kind,
  prefill,
  className,
  children,
}: {
  kind: ModalKind;
  prefill?: Record<string, string>;
  className?: string;
  children: ReactNode;
}) {
  const { openModal } = useModals();
  return (
    <button type="button" className={className} onClick={() => openModal(kind, prefill)}>
      {children}
    </button>
  );
}
