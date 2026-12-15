export const VAPI_PUBLIC_KEY = "cefde3da-89e8-48b1-9a51-2ed94e6eed58";
export const VAPI_ASSISTANT_ID = "0143d17e-50e5-4166-b442-1b95cb6af8aa";

export type VapiCallStatus = "idle" | "connecting" | "active" | "ending";

export interface TranscriptEntry {
  role: "assistant" | "user";
  text: string;
  isFinal: boolean;
}

export interface VapiCallState {
  status: VapiCallStatus;
  isAssistantSpeaking: boolean;
  error: string | null;
  transcript: TranscriptEntry[];
}

export const initialVapiCallState: VapiCallState = {
  status: "idle",
  isAssistantSpeaking: false,
  error: null,
  transcript: [],
};

export type VapiCallAction =
  | { type: "start" }
  | { type: "call-start" }
  | { type: "call-end" }
  | { type: "ending" }
  | { type: "speech-start" }
  | { type: "speech-end" }
  | { type: "call-error"; message: string }
  | { type: "transcript"; entry: TranscriptEntry };

export function vapiCallReducer(state: VapiCallState, action: VapiCallAction): VapiCallState {
  switch (action.type) {
    case "start":
      return { ...initialVapiCallState, status: "connecting" };
    case "call-start":
      return { ...state, status: "active", isAssistantSpeaking: false, error: null };
    case "ending":
      return { ...state, status: "ending", isAssistantSpeaking: false };
    case "call-end":
      return { ...state, status: "idle", isAssistantSpeaking: false };
    case "speech-start":
      return state.status === "active" ? { ...state, isAssistantSpeaking: true } : state;
    case "speech-end":
      return { ...state, isAssistantSpeaking: false };
    case "call-error":
      return { ...state, status: "idle", isAssistantSpeaking: false, error: action.message };
    case "transcript": {
      if (!action.entry.text.trim()) return state;
      const last = state.transcript.at(-1);
      const transcript = last && last.role === action.entry.role && !last.isFinal
        ? [...state.transcript.slice(0, -1), action.entry]
        : [...state.transcript, action.entry];
      return { ...state, transcript: transcript.slice(-12) };
    }
  }
}

export function transcriptFromVapiMessage(message: unknown): TranscriptEntry | null {
  if (!message || typeof message !== "object") return null;
  const value = message as Record<string, unknown>;
  const messageType = value["type"];
  if (messageType !== "transcript" && messageType !== "transcript[transcriptType='final']") return null;
  const role = value["role"];
  const text = value["transcript"];
  const transcriptType = value["transcriptType"];
  if ((role !== "assistant" && role !== "user") || typeof text !== "string") return null;
  return { role, text, isFinal: transcriptType === "final" || messageType === "transcript[transcriptType='final']" };
}

function errorField(error: unknown, field: string): string | null {
  if (!error || typeof error !== "object") return null;
  const value = (error as Record<string, unknown>)[field];
  return typeof value === "string" ? value : null;
}

export function isNonFatalVapiError(error: unknown): boolean {
  const stage = errorField(error, "stage");
  return stage === "audio-processing-setup" || stage === "audio-processor-recovery";
}

export function vapiErrorMessage(error: unknown): string {
  const type = errorField(error, "type") ?? "";
  const nested = error && typeof error === "object" ? (error as Record<string, unknown>)["error"] : null;
  const name = errorField(error, "name") ?? errorField(nested, "name") ?? "";
  const signature = `${type} ${name}`;
  if (/NotAllowedError|PermissionDeniedError/.test(signature)) {
    return "Microphone access was blocked. Allow microphone access in your browser, then try again.";
  }
  if (/NotFoundError|DevicesNotFoundError/.test(signature)) {
    return "No microphone was found. Connect a microphone and try again.";
  }
  if (/NotReadableError|TrackStartError/.test(signature)) {
    return "Your microphone is busy. Close other apps using it, then try again.";
  }
  if (/AbortError/.test(signature)) return "Call setup was cancelled. You can start again when you're ready.";
  return "Nova couldn't start the call right now. Please try again in a moment.";
}
