import { useCallback, useEffect, useReducer, useRef } from "react";
import type Vapi from "@vapi-ai/web";
import {
  VAPI_ASSISTANT_ID,
  VAPI_PUBLIC_KEY,
  initialVapiCallState,
  isNonFatalVapiError,
  transcriptFromVapiMessage,
  vapiCallReducer,
  vapiErrorMessage,
} from "@/lib/vapi-call";

export function useVapiCall() {
  const [state, dispatch] = useReducer(vapiCallReducer, initialVapiCallState);
  const vapiRef = useRef<Vapi | null>(null);
  const mountedRef = useRef(true);
  const startingRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const vapi = vapiRef.current;
      vapiRef.current = null;
      if (vapi) {
        vapi.removeAllListeners();
        void vapi.stop().catch(() => undefined);
      }
    };
  }, []);

  const stopCall = useCallback(async () => {
    const vapi = vapiRef.current;
    if (!vapi) {
      dispatch({ type: "call-end" });
      return;
    }
    dispatch({ type: "ending" });
    try {
      await vapi.stop();
    } catch {
      if (mountedRef.current) {
        dispatch({ type: "call-error", message: "The call couldn't close cleanly. You can start a new call." });
      }
    } finally {
      if (mountedRef.current) dispatch({ type: "call-end" });
    }
  }, []);

  const startCall = useCallback(async () => {
    if (startingRef.current) return;
    startingRef.current = true;
    dispatch({ type: "start" });
    try {
      const vapiModule = await import("@vapi-ai/web");
      // The SDK is CommonJS, so some bundlers wrap its default export a second time.
      const maybeNested = vapiModule.default as unknown as { default?: typeof Vapi };
      const VapiClient = maybeNested.default ?? vapiModule.default;
      if (!mountedRef.current) return;
      let vapi = vapiRef.current;
      if (!vapi) {
        vapi = new VapiClient(VAPI_PUBLIC_KEY);
        vapiRef.current = vapi;
        vapi.on("call-start", () => dispatch({ type: "call-start" }));
        vapi.on("call-end", () => dispatch({ type: "call-end" }));
        vapi.on("speech-start", () => dispatch({ type: "speech-start" }));
        vapi.on("speech-end", () => dispatch({ type: "speech-end" }));
        vapi.on("message", (message: unknown) => {
          const entry = transcriptFromVapiMessage(message);
          if (entry) dispatch({ type: "transcript", entry });
        });
        vapi.on("error", (error: unknown) => {
          if (isNonFatalVapiError(error)) return;
          console.error("Nova call error", error);
          if (mountedRef.current) dispatch({ type: "call-error", message: vapiErrorMessage(error) });
          void vapi?.stop().catch(() => undefined);
        });
      }
      await vapi.start(VAPI_ASSISTANT_ID);
    } catch (error: unknown) {
      console.error("Nova call failed to start", error);
      if (mountedRef.current) dispatch({ type: "call-error", message: vapiErrorMessage(error) });
      await vapiRef.current?.stop().catch(() => undefined);
    } finally {
      startingRef.current = false;
    }
  }, []);

  const toggleCall = useCallback(async () => {
    if (state.status === "active") await stopCall();
    else if (state.status === "idle") await startCall();
  }, [startCall, state.status, stopCall]);

  return { ...state, isBusy: state.status === "connecting" || state.status === "ending", toggleCall };
}
