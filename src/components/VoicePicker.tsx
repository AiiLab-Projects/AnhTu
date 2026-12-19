"use client";

import { useEffect, useState } from "react";
import {
  VOICE_SAMPLE, getVoicePreference, recordedVoices, setVoicePreference, speakVietnamese, subscribeVoicePreference,
} from "@/lib/speech";

// Hàng chọn giọng ngay trong bài: bấm tên giọng là đổi giọng và nghe thử luôn.
export function VoicePicker() {
  const [choice, setChoice] = useState<string>(recordedVoices[0].id);

  useEffect(() => {
    const update = () => setChoice(getVoicePreference());
    update();
    return subscribeVoicePreference(update);
  }, []);

  return (
    <div className="voice-picker" role="radiogroup" aria-label="Chọn giọng đọc">
      <span className="voice-picker-label">Giọng đọc:</span>
      {recordedVoices.map((voice) => {
        const [name, region] = voice.label.split(" · ");
        const active = choice === voice.id;
        return (
          <button
            key={voice.id}
            type="button"
            role="radio"
            aria-checked={active}
            className={`voice-chip${active ? " voice-chip--active" : ""}`}
            title={voice.description}
            onClick={() => { setVoicePreference(voice.id); void speakVietnamese(VOICE_SAMPLE); }}
          >
            <strong>{name}</strong>
            {region && <small>{region}</small>}
          </button>
        );
      })}
    </div>
  );
}
