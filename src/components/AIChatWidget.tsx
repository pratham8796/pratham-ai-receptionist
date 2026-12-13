import { useEffect, useRef } from "react";
import { CHAT_WEBHOOK_URL, isChatWebhookConfigured } from "@/lib/chat-config";

export function AIChatWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    async function mountChat() {
      const [{ createChat }, { ref }] = await Promise.all([import("@n8n/chat"), import("vue")]);
      if (cancelled || !target) return;
      const configured = isChatWebhookConfigured(CHAT_WEBHOOK_URL);
      const app = createChat({
        target,
        webhookUrl: CHAT_WEBHOOK_URL,
        mode: "window",
        showWindowCloseButton: true,
        showWelcomeScreen: false,
        loadPreviousSession: false,
        disabled: ref(!configured),
        allowFileUploads: false,
        initialMessages: configured
          ? ["Hi! Welcome to Pratham AI. How can I help you automate your business?"]
          : ["Welcome to Pratham AI. Live AI chat is being connected. In the meantime, use the Call us, WhatsApp or Email us buttons below to reach our team."],
        i18n: {
          en: {
            title: "Pratham AI",
            subtitle: configured ? "Your AI automation assistant" : "Live chat · Coming soon",
            footer: "",
            getStarted: "Start a conversation",
            inputPlaceholder: configured ? "Ask about AI automation…" : "Chat connection pending",
            closeButtonTooltip: "Close chat",
          },
        },
      });

      // The official launcher is a div; give it keyboard and screen-reader support.
      const toggle = target.querySelector<HTMLElement>(".chat-window-toggle");
      const panel = target.querySelector<HTMLElement>(".chat-window");
      function updateToggle() {
        const open = !!panel && panel.style.display !== "none";
        toggle?.setAttribute("aria-label", open ? "Minimize AI chat" : "Open AI chat");
        toggle?.setAttribute("aria-expanded", String(open));
      }
      function onKeyDown(event: KeyboardEvent) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle?.click();
        }
      }
      toggle?.setAttribute("role", "button");
      toggle?.setAttribute("tabindex", "0");
      toggle?.addEventListener("keydown", onKeyDown);
      updateToggle();
      const observer = new MutationObserver(updateToggle);
      if (panel) observer.observe(panel, { attributes: true, attributeFilter: ["style"] });
      dispose = () => {
        observer.disconnect();
        toggle?.removeEventListener("keydown", onKeyDown);
        app.unmount();
      };
    }

    mountChat().catch((error: unknown) => console.error("Unable to load Pratham AI chat", error));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <div id="pratham-ai-chat" ref={container} />;
}