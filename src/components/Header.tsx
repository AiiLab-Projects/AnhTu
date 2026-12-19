"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/content/site";
import {
  clearVoiceLog, formatVoiceLog, getVietnameseVoices, getVoiceLog, getVoicePreference,
  isVoiceMuted, recordedVoices, setVoiceMuted, setVoicePreference, subscribeVoicePreference,
  speakVietnamese, subscribeVoiceLog, subscribeVoiceMuted, type VoiceLogEntry,
} from "@/lib/speech";
import { TeacherAvatar } from "./TeacherAvatar";
import { Icon, type IconName } from "./Icon";
import { HeaderAuth } from "./HeaderAuth";

// Tạm ẩn nút Đăng nhập/tài khoản: dự án Supabase đang không hoạt động (đăng ký báo lỗi).
// Khôi phục Supabase xong thì đổi thành true. Trang /dang-nhap, /dang-ky vẫn còn nếu vào thẳng đường dẫn.
const SHOW_ACCOUNT = false;
import { XpBadge } from "./XpBadge";

const navIcons: Record<string, IconName> = { home: "home", book: "book", pencil: "pencil", trophy: "trophy", star: "star", mail: "mail" };

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [voiceChoice, setVoiceChoice] = useState(recordedVoices[0].id);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceError, setVoiceError] = useState("");
  const [voiceLog, setVoiceLog] = useState<VoiceLogEntry[]>([]);
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => { setMuted(isVoiceMuted()); return subscribeVoiceMuted(() => setMuted(isVoiceMuted())); }, []);

  useEffect(() => {
    if (!voiceOpen) return;
    const update = () => setVoiceLog([...getVoiceLog()]);
    update();
    return subscribeVoiceLog(update);
  }, [voiceOpen]);

  useEffect(() => subscribeVoicePreference(() => setVoiceChoice(getVoicePreference())), []);

  useEffect(() => {
    setVoiceChoice(getVoicePreference());
    if (!window.speechSynthesis) return;
    const update = () => setVoices(getVietnameseVoices());
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", update);
  }, []);

  useEffect(() => {
    if (!voiceOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setVoiceOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [voiceOpen]);

  function chooseVoice(value: string) {
    setVoiceChoice(value);
    setVoicePreference(value);
  }

  return (
    <header className="site-header">
      <div className="header-shell">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Cô Tú - về trang chủ" onClick={() => setMenuOpen(false)}>
            <span className="brand-avatar"><TeacherAvatar title="Cô Tú" /></span>
            <span className="brand-text"><strong>{siteContent.brand.name}</strong><small>{siteContent.brand.subtitle}</small></span>
          </Link>

          <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`} aria-label="Điều hướng chính">
            {siteContent.navigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  className={active ? "nav-link nav-link--active" : "nav-link"}
                  href={item.href}
                  key={item.label}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-icon" aria-hidden="true"><Icon name={navIcons[item.icon]} size={18} /></span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="header-tools">
            <XpBadge />
            {SHOW_ACCOUNT && <HeaderAuth />}
            <button
              className={`tool-button${muted ? " tool-button--muted" : ""}`}
              type="button"
              onClick={() => setVoiceMuted(!muted)}
              onDoubleClick={() => setVoiceOpen(true)}
              aria-pressed={muted}
              aria-label={muted ? "Bật tiếng" : "Tắt tiếng (nhấp đôi để mở cài đặt giọng đọc)"}
              title={muted ? "Bật tiếng — nhấp đôi để mở cài đặt" : "Tắt tiếng — nhấp đôi để mở cài đặt"}
            >
              <Icon name={muted ? "speaker-off" : "speaker"} size={22} />
            </button>
            <button
              className="tool-button tool-button--settings"
              type="button"
              onClick={() => setVoiceOpen(true)}
              aria-label="Cài đặt giọng đọc"
              title="Cài đặt giọng đọc"
            >
              <Icon name="user" size={20} />
            </button>
            <button
              className="tool-button menu-toggle"
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? "x" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </div>

      {voiceOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setVoiceOpen(false); }}>
          <div className="voice-modal" role="dialog" aria-modal="true" aria-labelledby="voice-title">
            <div className="voice-modal-head">
              <div className="voice-modal-icon"><Icon name="speaker" size={26} /></div>
              <div><h2 id="voice-title">Cài đặt giọng đọc</h2><p>Chọn giọng để nghe bài học và câu hỏi.</p></div>
              <button className="modal-close" type="button" onClick={() => setVoiceOpen(false)} aria-label="Đóng"><Icon name="x" size={22} /></button>
            </div>
            <div className="voice-modal-body">
              <label className="voice-mute">
                <input type="checkbox" checked={muted} onChange={(event) => setVoiceMuted(event.target.checked)} />
                <span><strong>Tắt tiếng cả trang</strong><small>Khi tắt, Cô Tú sẽ không đọc dù em bấm nút loa.</small></span>
              </label>
              <p className="voice-group">Bản ghi âm có sẵn — nghe được trên mọi thiết bị</p>
              {recordedVoices.map((voice) => (
                <label className="voice-option" key={voice.id}>
                  <input type="radio" name="voice" checked={voiceChoice === voice.id} onChange={() => chooseVoice(voice.id)} />
                  <span><strong>{voice.label}</strong><small>{voice.description}</small></span>
                </label>
              ))}
              {voices.length > 0 && <p className="voice-group">Giọng có sẵn trên thiết bị này</p>}
              {voices.map((voice) => (
                <label className="voice-option" key={voice.name}>
                  <input type="radio" name="voice" checked={voiceChoice === voice.name} onChange={() => chooseVoice(voice.name)} />
                  <span><strong>{voice.name}</strong><small>{voice.lang} · giọng có sẵn trên thiết bị</small></span>
                </label>
              ))}
              <button className="pill-button voice-test" type="button" onClick={async () => {
                setVoiceError("");
                if (muted) { setVoiceError("Em đang tắt tiếng — hãy bật tiếng để nghe thử."); return; }
                const result = await speakVietnamese("Chào em, cô là Cô Tú. Chúng mình cùng học tiếng Việt nhé!", setVoiceError);
                if (result) setVoiceError(result);
              }}><Icon name="speaker" size={18} /> Nghe thử</button>
              <p className="voice-note" role="status">{voiceError || (voices.length ? "Em có thể chọn bản ghi âm hoặc giọng tiếng Việt có sẵn trên thiết bị." : "Mọi giọng ghi âm đều có sẵn cho bài học, bài tập và câu hỏi.")}</p>
              <details className="voice-log">
                <summary>Nhật ký giọng đọc ({voiceLog.length})</summary>
                {voiceLog.length ? <ol>
                  {voiceLog.map((entry, index) => (
                    <li key={`${entry.at}-${index}`} className={entry.ok ? "" : "voice-log--fail"}>
                      <span>{new Date(entry.at).toLocaleTimeString("vi-VN")} · {entry.source}{entry.note ? ` · ${entry.note}` : ""} · {entry.ok ? "OK" : "lỗi"}</span>
                      <small>{entry.text}</small>
                    </li>
                  ))}
                </ol> : <p>Chưa có lượt đọc nào. Bấm "Nghe thử" hoặc nút loa trong bài học.</p>}
                <div className="voice-log-actions">
                  <button type="button" onClick={async () => {
                    try { await navigator.clipboard.writeText(formatVoiceLog()); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { setVoiceError("Không sao chép được nhật ký."); }
                  }}>{copied ? "Đã sao chép ✓" : "Sao chép nhật ký"}</button>
                  <button type="button" onClick={clearVoiceLog}>Xoá</button>
                </div>
              </details>
              <p className="voice-credit"><a href="/audio/vi/CREDITS.txt" target="_blank" rel="noreferrer">Nguồn giọng đọc</a></p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
