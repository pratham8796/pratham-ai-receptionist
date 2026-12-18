import { describe, expect, it } from "vitest";
import {
  VAPI_ASSISTANT_ID,
  VAPI_PUBLIC_KEY,
  initialVapiCallState,
  transcriptFromVapiMessage,
  vapiCallReducer,
} from "@/lib/vapi-call";

describe("Nova browser call", () => {
  it("uses the supplied Vapi public key and assistant ID", () => {
    expect(VAPI_PUBLIC_KEY).toBe("cefde3da-89e8-48b1-9a51-2ed94e6eed58");
    expect(VAPI_ASSISTANT_ID).toBe("0143a37e-50e5-4766-bd42-fb5ddb8f4aaa");
  });

  it("becomes active only after Vapi confirms the call has started", () => {
    const connecting = vapiCallReducer(initialVapiCallState, { type: "start" });
    expect(connecting.status).toBe("connecting");
    expect(vapiCallReducer(connecting, { type: "call-start" }).status).toBe("active");
  });

  it("tracks assistant speech only during an active call", () => {
    const idleSpeech = vapiCallReducer(initialVapiCallState, { type: "speech-start" });
    expect(idleSpeech.isAssistantSpeaking).toBe(false);
    const active = { ...initialVapiCallState, status: "active" as const };
    const speaking = vapiCallReducer(active, { type: "speech-start" });
    expect(speaking.isAssistantSpeaking).toBe(true);
    expect(vapiCallReducer(speaking, { type: "speech-end" }).isAssistantSpeaking).toBe(false);
  });

  it("returns to idle and clears the speaking indicator when the call ends", () => {
    const active = { ...initialVapiCallState, status: "active" as const, isAssistantSpeaking: true };
    const ended = vapiCallReducer(active, { type: "call-end" });
    expect(ended.status).toBe("idle");
    expect(ended.isAssistantSpeaking).toBe(false);
  });

  it("replaces a partial caption with its final version", () => {
    const active = { ...initialVapiCallState, status: "active" as const };
    const partial = transcriptFromVapiMessage({ type: "transcript", role: "assistant", transcript: "Hello", transcriptType: "partial" });
    const final = transcriptFromVapiMessage({ type: "transcript", role: "assistant", transcript: "Hello, I'm Nova.", transcriptType: "final" });
    expect(partial).not.toBeNull();
    expect(final).not.toBeNull();
    if (!partial || !final) return;
    const withPartial = vapiCallReducer(active, { type: "transcript", entry: partial });
    const withFinal = vapiCallReducer(withPartial, { type: "transcript", entry: final });
    expect(withFinal.transcript).toEqual([{ role: "assistant", text: "Hello, I'm Nova.", isFinal: true }]);
  });
});
