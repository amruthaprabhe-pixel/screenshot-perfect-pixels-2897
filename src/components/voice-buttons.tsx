import { Mic, Square, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useDictation, useSpeaker } from "@/hooks/use-speech";
import { useApp } from "@/lib/app-state";
import { SPEECH_CODES } from "@/lib/langs";

export function MicButton({ onText, className }: { onText: (text: string) => void; className?: string }) {
  const { lang, t } = useApp();
  const { listening, start, stop } = useDictation(SPEECH_CODES[lang], onText);
  return (
    <Button
      type="button"
      variant={listening ? "default" : "outline"}
      size="icon"
      className={className}
      aria-label={listening ? t.common.stop : t.common.speak}
      aria-pressed={listening}
      onClick={() => {
        if (listening) stop();
        else if (!start()) toast.error(t.common.noVoice);
      }}
    >
      {listening ? <Square className="size-4" /> : <Mic className="size-4" />}
    </Button>
  );
}

export function ListenButton({ text, size = "sm" }: { text: string; size?: "sm" | "lg" }) {
  const { lang, t } = useApp();
  const { speaking, speak, stop } = useSpeaker(SPEECH_CODES[lang]);
  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      onClick={() => {
        if (speaking) stop();
        else if (!speak(text)) toast.error(t.common.noVoice);
      }}
    >
      {speaking ? <Square className="size-4" /> : <Volume2 className="size-4" />}
      {speaking ? t.common.stop : t.common.listen}
    </Button>
  );
}
