import React, { useMemo, useRef, useState } from "react";
import Cropper from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Copy,
  Heart,
  Image as ImageIcon,
  MoreVertical,
  Pencil,
  Plus,
  Send,
  Trash2,
  Upload,
  X,
} from "lucide-react";

const translations = {
  en: {
    appName: "Chat Scene Builder",
    exportPng: "PNG",
    tabs: { scene: "Scene", character: "Character", chat: "Chat", style: "Style", export: "Export" },
    sceneTitle: "Scene",
    sceneDesc: "Upload, crop, and preview the background image.",
    characterTitle: "Character",
    characterDesc: "Upload and crop avatars for both sides.",
    chatTitle: "Chat",
    chatDesc: "Add, edit, duplicate, delete, and reorder messages.",
    styleTitle: "Style",
    styleDesc: "Theme controls will be added later.",
    exportTitle: "Export",
    exportDesc: "PNG export will be added after image and style controls are approved.",
    inputPlaceholder: "Type a reply...",
    status: "online / teasing",
    addHerText: "+ Her Text",
    addMyText: "+ My Text",
    addImage: "+ Image",
    top: "Top",
    bottom: "Bottom",
    messages: "Messages",
    emptyMessages: "No messages yet. Add Her Text or My Text to start.",
    editMessage: "Edit Message",
    addImageMessage: "Add Image Message",
    sender: "Sender",
    her: "Her",
    me: "Me",
    text: "Text",
    done: "Done",
    cancel: "Cancel",
    duplicate: "Duplicate",
    delete: "Delete",
    imagePreview: "Image message",
    newHerMessage: "New message from her.",
    newMyMessage: "New reply from me.",
    sampleImageCaption: "Image message",
    uploadBackground: "Upload Background",
    removeBackground: "Remove Background",
    backgroundTip: "Use a vertical image for best results. If you change ratio later, re-upload or re-crop the background.",
    characterAvatar: "Character Avatar",
    myAvatar: "My Avatar",
    upload: "Upload",
    remove: "Remove",
    noImage: "No image",
    imageMessageNote: "Choose sender and ratio before adding an image bubble.",
    previewRatio: "Preview Ratio",
    ratioTall: "9:20 Tall",
    ratioCompact: "9:16 Compact",
    cropBackground: "Crop Background",
    cropAvatar: "Crop Avatar",
    cropChatImage: "Crop Chat Image",
    zoom: "Zoom",
    apply: "Apply",
    cropTip: "Drag to reposition. Pinch or use zoom to scale.",
    imageRatio: "Image Ratio",
    chooseImage: "Choose Image",
    ratioSquare: "1:1",
    ratioLandscape: "4:3",
    ratioPortrait: "3:4",
    ratioStory: "9:16",
    ratioWide: "16:9",
  },
  th: {
    appName: "Chat Scene Builder",
    exportPng: "PNG",
    tabs: { scene: "ฉาก", character: "ตัวละคร", chat: "แชท", style: "สไตล์", export: "ส่งออก" },
    sceneTitle: "ฉาก",
    sceneDesc: "อัปโหลด ครอป และดูตัวอย่างพื้นหลัง",
    characterTitle: "ตัวละคร",
    characterDesc: "อัปโหลดและครอป avatar ของทั้งสองฝั่ง",
    chatTitle: "แชท",
    chatDesc: "เพิ่ม แก้ไข คัดลอก ลบ และเรียงลำดับข้อความ",
    styleTitle: "สไตล์",
    styleDesc: "ตัวปรับธีมจะเพิ่มภายหลัง",
    exportTitle: "ส่งออก",
    exportDesc: "Export PNG จะเพิ่มหลังจากระบบรูปและสไตล์ผ่านแล้ว",
    inputPlaceholder: "พิมพ์ตอบกลับ...",
    status: "ออนไลน์ / กำลังหยอก",
    addHerText: "+ ข้อความเธอ",
    addMyText: "+ ข้อความฉัน",
    addImage: "+ รูป",
    top: "บน",
    bottom: "ล่าง",
    messages: "ข้อความ",
    emptyMessages: "ยังไม่มีข้อความ เพิ่มข้อความเธอหรือข้อความฉันเพื่อเริ่ม",
    editMessage: "แก้ไขข้อความ",
    addImageMessage: "เพิ่มรูปในแชท",
    sender: "ผู้ส่ง",
    her: "เธอ",
    me: "ฉัน",
    text: "ข้อความ",
    done: "เสร็จ",
    cancel: "ยกเลิก",
    duplicate: "คัดลอก",
    delete: "ลบ",
    imagePreview: "รูปในแชท",
    newHerMessage: "ข้อความใหม่จากเธอ",
    newMyMessage: "ข้อความตอบกลับใหม่จากฉัน",
    sampleImageCaption: "รูปในแชท",
    uploadBackground: "อัปโหลดพื้นหลัง",
    removeBackground: "ลบพื้นหลัง",
    backgroundTip: "แนะนำให้ใช้รูปแนวตั้ง ถ้าเปลี่ยนอัตราส่วนทีหลังควรอัปโหลดหรือครอปพื้นหลังใหม่",
    characterAvatar: "Avatar ตัวละคร",
    myAvatar: "Avatar ฉัน",
    upload: "อัปโหลด",
    remove: "ลบ",
    noImage: "ยังไม่มีรูป",
    imageMessageNote: "เลือกฝั่งและอัตราส่วนก่อนเพิ่มรูปในแชท",
    previewRatio: "อัตราส่วน Preview",
    ratioTall: "9:20 สูง",
    ratioCompact: "9:16 กะทัดรัด",
    cropBackground: "ครอปพื้นหลัง",
    cropAvatar: "ครอป Avatar",
    cropChatImage: "ครอปรูปในแชท",
    zoom: "ซูม",
    apply: "ใช้รูปนี้",
    cropTip: "ลากเพื่อจัดตำแหน่ง และซูมเพื่อย่อขยายรูป",
    imageRatio: "อัตราส่วนรูป",
    chooseImage: "เลือกรูป",
    ratioSquare: "1:1",
    ratioLandscape: "4:3",
    ratioPortrait: "3:4",
    ratioStory: "9:16",
    ratioWide: "16:9",
  },
};

const initialMessages = [
  { id: "msg_1", sender: "her", type: "text", text: "You came back late tonight." },
  { id: "msg_2", sender: "me", type: "text", text: "Sorry, I was busy today." },
  { id: "msg_3", sender: "her", type: "text", text: "I know what kind of picture you like." },
  { id: "msg_4", sender: "her", type: "image", imageUrl: null, caption: "Preview image message" },
  {
    id: "msg_5",
    sender: "her",
    type: "text",
    text: "I was waiting for you this whole time, and you still came back with that innocent look on your face.",
  },
  { id: "msg_6", sender: "me", type: "text", text: "You already know the answer." },
];

const imageRatioOptions = [
  { value: "1:1", aspect: 1, labelKey: "ratioSquare" },
  { value: "4:3", aspect: 4 / 3, labelKey: "ratioLandscape" },
  { value: "3:4", aspect: 3 / 4, labelKey: "ratioPortrait" },
  { value: "9:16", aspect: 9 / 16, labelKey: "ratioStory" },
  { value: "16:9", aspect: 16 / 9, labelKey: "ratioWide" },
];

function classNames(...items) {
  return items.filter(Boolean).join(" ");
}

function createId() {
  return `msg_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function readImageFile(file, onLoaded) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => onLoaded(String(reader.result));
  reader.readAsDataURL(file);
}

function createImage(imageSrc) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", reject);
    image.src = imageSrc;
  });
}

async function getCroppedImage(imageSrc, croppedAreaPixels, outputWidth = 1200) {
  const image = await createImage(imageSrc);
  const scale = Math.min(outputWidth / croppedAreaPixels.width, 1);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = Math.round(croppedAreaPixels.width * scale);
  canvas.height = Math.round(croppedAreaPixels.height * scale);

  context.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return canvas.toDataURL("image/jpeg", 0.92);
}

function ImageUploadButton({ label, onImageLoaded, compact = false }) {
  return (
    <label
      className={classNames(
        "flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/10 font-semibold text-white active:scale-95",
        compact ? "px-3 py-2 text-xs" : "px-3 py-3 text-xs"
      )}
    >
      <Upload className="h-3.5 w-3.5" />
      {label}
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          readImageFile(file, onImageLoaded);
          event.target.value = "";
        }}
      />
    </label>
  );
}

function CropModal({ t, cropConfig, onClose }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [isApplying, setIsApplying] = useState(false);

  if (!cropConfig) return null;

  const handleApply = async () => {
    if (!croppedAreaPixels || isApplying) return;
    setIsApplying(true);
    try {
      const croppedImage = await getCroppedImage(cropConfig.imageSrc, croppedAreaPixels, cropConfig.outputWidth || 1200);
      cropConfig.onApply(croppedImage);
      onClose();
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full flex-col rounded-t-3xl border-t border-white/10 bg-slate-950 shadow-2xl">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-white">{cropConfig.title}</h2>
            <p className="mt-0.5 text-[11px] text-slate-400">{t.cropTip}</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white active:scale-95">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mx-4 h-[52vh] overflow-hidden rounded-2xl bg-black">
          <Cropper
            image={cropConfig.imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={cropConfig.aspect}
            cropShape={cropConfig.cropShape || "rect"}
            showGrid={cropConfig.cropShape !== "round"}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_, areaPixels) => setCroppedAreaPixels(areaPixels)}
          />
        </div>

        <div className="space-y-4 p-4">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
              <span>{t.zoom}</span>
              <span>{zoom.toFixed(1)}x</span>
            </div>
            <input type="range" min="1" max="3" step="0.05" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-cyan-400" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={onClose} className="rounded-2xl bg-white/10 px-4 py-3 text-sm font-semibold text-white active:scale-95">
              {t.cancel}
            </button>
            <button type="button" onClick={handleApply} disabled={isApplying} className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 disabled:opacity-60 active:scale-95">
              {isApplying ? "..." : t.apply}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TopBar({ language, setLanguage, t }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-white/10 bg-slate-950/90 px-4 backdrop-blur-xl">
      <div>
        <h1 className="text-sm font-semibold tracking-wide text-white">{t.appName}</h1>
        <p className="text-[11px] text-slate-400">Mobile-first dating sim chat UI</p>
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => setLanguage(language === "en" ? "th" : "en")} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white shadow-sm active:scale-95">
          {language === "en" ? "TH" : "EN"}
        </button>
        <button type="button" disabled aria-disabled="true" className="rounded-full bg-cyan-400/35 px-3 py-1.5 text-xs font-bold text-slate-300 shadow-lg shadow-cyan-400/10">
          {t.exportPng}
        </button>
      </div>
    </header>
  );
}

function PhoneStatusBar() {
  return (
    <div className="flex h-7 shrink-0 items-center justify-between px-4 text-[11px] font-medium text-white/90">
      <span>22:25</span>
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-3 rounded-[2px] border border-white/80" />
        <span>100%</span>
      </div>
    </div>
  );
}

function AvatarCircle({ imageUrl, fallback, className }) {
  return (
    <div className={classNames("grid shrink-0 place-items-center overflow-hidden rounded-full", className)}>
      {imageUrl ? <img src={imageUrl} alt="avatar" className="h-full w-full object-cover" /> : <span>{fallback}</span>}
    </div>
  );
}

function DatingHeader({ t, characterAvatar }) {
  return (
    <div className="shrink-0 border-y border-white/10 bg-slate-950/45 px-3 py-2 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <AvatarCircle imageUrl={characterAvatar} fallback="F" className="h-9 w-9 border border-cyan-200/30 bg-gradient-to-br from-cyan-300/80 to-violet-400/80 text-sm font-bold text-white shadow-lg shadow-cyan-500/20" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-semibold text-white">Furina</p>
              <span className="shrink-0 rounded-full bg-pink-400/20 px-1.5 py-0.5 text-[10px] font-semibold text-pink-100">
                <Heart className="mr-0.5 inline h-2.5 w-2.5 fill-current" />72%
              </span>
            </div>
            <p className="truncate text-[11px] text-cyan-100/80">{t.status}</p>
          </div>
        </div>
        <button className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/5 text-white/80">
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function TextBubble({ message, characterAvatar, myAvatar }) {
  const isHer = message.sender === "her";
  return (
    <div className={classNames("flex w-full gap-2", isHer ? "justify-start" : "justify-end")}>
      {isHer && <AvatarCircle imageUrl={characterAvatar} fallback="F" className="mt-1 h-7 w-7 bg-cyan-300/80 text-[11px] font-bold text-slate-950" />}
      <div className={classNames("max-w-[76%] whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-[13px] leading-relaxed shadow-lg backdrop-blur-md", isHer ? "rounded-tl-md border border-white/10 bg-slate-900/70 text-white" : "rounded-tr-md bg-cyan-400/80 text-slate-950")}>{message.text}</div>
      {!isHer && myAvatar && <AvatarCircle imageUrl={myAvatar} fallback="M" className="mt-1 h-7 w-7 bg-white/20 text-[11px] font-bold text-white" />}
    </div>
  );
}

function ImageBubble({ message, t, characterAvatar, myAvatar }) {
  const isHer = message.sender === "her";
  return (
    <div className={classNames("flex w-full gap-2", isHer ? "justify-start" : "justify-end")}>
      {isHer && <AvatarCircle imageUrl={characterAvatar} fallback="F" className="mt-1 h-7 w-7 bg-cyan-300/80 text-[11px] font-bold text-slate-950" />}
      <div className={classNames("w-[68%] overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-lg backdrop-blur-md", isHer ? "rounded-tl-md" : "rounded-tr-md")}>
        <div className="grid place-items-center bg-gradient-to-br from-cyan-300/30 via-indigo-400/20 to-pink-400/30">
          {message.imageUrl ? <img src={message.imageUrl} alt="chat upload" className="h-auto w-full object-contain" /> : <div className="grid aspect-[4/3] w-full place-items-center"><ImageIcon className="h-8 w-8 text-white/75" /></div>}
        </div>
        <p className="px-3 py-2 text-[12px] text-white/85">{message.caption || t.imagePreview}</p>
      </div>
      {!isHer && myAvatar && <AvatarCircle imageUrl={myAvatar} fallback="M" className="mt-1 h-7 w-7 bg-white/20 text-[11px] font-bold text-white" />}
    </div>
  );
}

function ChatScrollArea({ messages, t, chatScrollRef, characterAvatar, myAvatar }) {
  return (
    <div ref={chatScrollRef} className="min-h-0 flex-1 overflow-y-auto px-3 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {messages.length === 0 ? (
        <div className="grid h-full place-items-center px-5 text-center text-xs leading-relaxed text-white/55">{t.emptyMessages}</div>
      ) : (
        <div className="space-y-3">
          {messages.map((message) => message.type === "image" ? <ImageBubble key={message.id} message={message} t={t} characterAvatar={characterAvatar} myAvatar={myAvatar} /> : <TextBubble key={message.id} message={message} characterAvatar={characterAvatar} myAvatar={myAvatar} />)}
        </div>
      )}
    </div>
  );
}

function ChatInputBar({ t }) {
  return (
    <div className="shrink-0 border-t border-white/10 bg-slate-950/55 px-3 py-2 backdrop-blur-md">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-2 py-1.5">
        <button className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/90"><Plus className="h-4 w-4" /></button>
        <div className="min-w-0 flex-1 text-[12px] text-white/55">{t.inputPlaceholder}</div>
        <button className="grid h-8 w-8 place-items-center rounded-full bg-cyan-400 text-slate-950"><Send className="h-3.5 w-3.5" /></button>
      </div>
    </div>
  );
}

function PhonePreview({ t, messages, chatScrollRef, backgroundImage, characterAvatar, myAvatar, previewRatio }) {
  const phoneRatioClass = previewRatio === "9:16" ? "aspect-[9/16]" : "aspect-[9/20]";
  return (
    <div className="mx-auto flex w-[min(78vw,360px)] flex-col items-center">
      <div className={classNames("relative w-full overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900 shadow-2xl shadow-cyan-950/50 transition-all duration-300", phoneRatioClass)}>
        {backgroundImage ? <img src={backgroundImage} alt="background" className="absolute inset-0 h-full w-full object-cover" /> : <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,.35),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,.30),transparent_28%),linear-gradient(145deg,#0f172a,#111827_45%,#020617)]" />}
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative flex h-full flex-col">
          <PhoneStatusBar />
          <DatingHeader t={t} characterAvatar={characterAvatar} />
          <ChatScrollArea messages={messages} t={t} chatScrollRef={chatScrollRef} characterAvatar={characterAvatar} myAvatar={myAvatar} />
          <ChatInputBar t={t} />
        </div>
      </div>
    </div>
  );
}

function PreviewStage({ t, messages, chatScrollRef, backgroundImage, characterAvatar, myAvatar, previewRatio }) {
  return (
    <main className="flex min-h-0 flex-1 items-center justify-center px-4 py-5">
      <PhonePreview t={t} messages={messages} chatScrollRef={chatScrollRef} backgroundImage={backgroundImage} characterAvatar={characterAvatar} myAvatar={myAvatar} previewRatio={previewRatio} />
    </main>
  );
}

function SceneTab({ t, backgroundImage, setBackgroundImage, previewRatio, setPreviewRatio, openCropper }) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">{t.previewRatio}</p>
        <div className="grid grid-cols-2 gap-2">
          {[["9:20", t.ratioTall], ["9:16", t.ratioCompact]].map(([value, label]) => (
            <button key={value} type="button" onClick={() => setPreviewRatio(value)} className={classNames("rounded-2xl px-3 py-3 text-xs font-semibold active:scale-95", previewRatio === value ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white")}>{label}</button>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <ImageUploadButton label={t.uploadBackground} onImageLoaded={(imageSrc) => openCropper({ title: t.cropBackground, imageSrc, aspect: previewRatio === "9:16" ? 9 / 16 : 9 / 20, outputWidth: 1080, onApply: setBackgroundImage })} />
        {backgroundImage && <button type="button" onClick={() => setBackgroundImage(null)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-rose-500/15 px-3 py-3 text-xs font-semibold text-rose-100 active:scale-95"><X className="h-3.5 w-3.5" />{t.removeBackground}</button>}
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{t.backgroundTip}</p>
    </div>
  );
}

function CharacterTab({ t, characterAvatar, setCharacterAvatar, myAvatar, setMyAvatar, openCropper }) {
  const AvatarControl = ({ title, imageUrl, onImageLoaded, onRemove }) => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
      <div className="flex items-center gap-3">
        <AvatarCircle imageUrl={imageUrl} fallback="?" className="h-12 w-12 bg-white/10 text-sm font-bold text-white" />
        <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-white">{title}</p><p className="text-xs text-slate-500">{imageUrl ? "Uploaded" : t.noImage}</p></div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <ImageUploadButton label={t.upload} onImageLoaded={onImageLoaded} compact />
        <button type="button" onClick={onRemove} disabled={!imageUrl} className="rounded-2xl bg-rose-500/15 px-3 py-2 text-xs font-semibold text-rose-100 disabled:opacity-30 active:scale-95">{t.remove}</button>
      </div>
    </div>
  );
  const openAvatarCrop = (setter) => (imageSrc) => openCropper({ title: t.cropAvatar, imageSrc, aspect: 1, cropShape: "round", outputWidth: 512, onApply: setter });
  return <div className="space-y-3"><AvatarControl title={t.characterAvatar} imageUrl={characterAvatar} onImageLoaded={openAvatarCrop(setCharacterAvatar)} onRemove={() => setCharacterAvatar(null)} /><AvatarControl title={t.myAvatar} imageUrl={myAvatar} onImageLoaded={openAvatarCrop(setMyAvatar)} onRemove={() => setMyAvatar(null)} /></div>;
}

function ChatTab({ t, messages, onAddText, onOpenAddImageSheet, onEditMessage, onDuplicateMessage, onDeleteMessage, onMoveMessage, onScrollTop, onScrollBottom }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={() => onAddText("her")} className="rounded-2xl bg-white/10 px-3 py-3 text-xs font-semibold text-white active:scale-95">{t.addHerText}</button>
        <button type="button" onClick={() => onAddText("me")} className="rounded-2xl bg-cyan-400 px-3 py-3 text-xs font-bold text-slate-950 active:scale-95">{t.addMyText}</button>
        <button type="button" onClick={onOpenAddImageSheet} className="rounded-2xl bg-white/10 px-3 py-3 text-xs font-semibold text-white active:scale-95">{t.addImage}</button>
      </div>
      <p className="text-xs leading-relaxed text-slate-400">{t.imageMessageNote}</p>
      <div className="grid grid-cols-2 gap-2"><button type="button" onClick={onScrollTop} className="rounded-2xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 active:scale-95">{t.top}</button><button type="button" onClick={onScrollBottom} className="rounded-2xl border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 active:scale-95">{t.bottom}</button></div>
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">{t.messages}</h3>
        {messages.length === 0 ? <div className="rounded-2xl border border-dashed border-white/15 p-4 text-center text-xs leading-relaxed text-slate-400">{t.emptyMessages}</div> : (
          <div className="max-h-56 space-y-2 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {messages.map((message, index) => (
              <div key={message.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
                <p className="text-[11px] font-semibold text-cyan-200">{index + 1}. {message.sender === "her" ? t.her : t.me} · {message.type}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">{message.type === "image" ? message.caption || t.imagePreview : message.text}</p>
                <div className="mt-3 grid grid-cols-5 gap-1.5">
                  <button type="button" onClick={() => onEditMessage(message)} className="grid h-8 place-items-center rounded-xl bg-white/10 text-slate-200 active:scale-95"><Pencil className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => onMoveMessage(message.id, -1)} disabled={index === 0} className="grid h-8 place-items-center rounded-xl bg-white/10 text-slate-200 disabled:opacity-30 active:scale-95"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => onMoveMessage(message.id, 1)} disabled={index === messages.length - 1} className="grid h-8 place-items-center rounded-xl bg-white/10 text-slate-200 disabled:opacity-30 active:scale-95"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => onDuplicateMessage(message.id)} className="grid h-8 place-items-center rounded-xl bg-white/10 text-slate-200 active:scale-95"><Copy className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => onDeleteMessage(message.id)} className="grid h-8 place-items-center rounded-xl bg-rose-500/15 text-rose-200 active:scale-95"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function AddImageSheet({ t, isOpen, sender, setSender, ratio, setRatio, onChooseImage, onCancel }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/50 backdrop-blur-sm">
      <div className="w-full rounded-t-3xl border-t border-white/10 bg-slate-950 p-4 shadow-2xl">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/25" />
        <div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-semibold text-white">{t.addImageMessage}</h2><button type="button" onClick={onCancel} className="text-xs font-medium text-slate-400">{t.cancel}</button></div>
        <div className="space-y-4">
          <div><p className="mb-2 text-xs font-semibold text-slate-400">{t.sender}</p><div className="grid grid-cols-2 gap-2">{[["her", t.her], ["me", t.me]].map(([value, label]) => <button key={value} type="button" onClick={() => setSender(value)} className={classNames("rounded-2xl px-3 py-3 text-xs font-semibold active:scale-95", sender === value ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white")}>{label}</button>)}</div></div>
          <div><p className="mb-2 text-xs font-semibold text-slate-400">{t.imageRatio}</p><div className="grid grid-cols-5 gap-1.5">{imageRatioOptions.map((option) => <button key={option.value} type="button" onClick={() => setRatio(option.value)} className={classNames("rounded-xl px-2 py-2 text-[11px] font-semibold active:scale-95", ratio === option.value ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white")}>{t[option.labelKey]}</button>)}</div></div>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 active:scale-95"><Upload className="h-4 w-4" />{t.chooseImage}<input type="file" accept="image/*" className="hidden" onChange={(event) => { const file = event.target.files?.[0]; const selectedRatio = imageRatioOptions.find((option) => option.value === ratio) || imageRatioOptions[2]; readImageFile(file, (imageSrc) => onChooseImage(imageSrc, selectedRatio.aspect)); event.target.value = ""; }} /></label>
        </div>
      </div>
    </div>
  );
}

function EditMessageSheet({ t, message, draftText, setDraftText, draftSender, setDraftSender, onSave, onCancel }) {
  if (!message) return null;
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-black/50 px-3 py-4 backdrop-blur-sm [height:100dvh]">
      <div className="mx-auto flex min-h-full max-w-md items-start justify-center pb-28 pt-4">
        <div className="w-full rounded-3xl border border-white/10 bg-slate-950 p-4 shadow-2xl">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/25" />
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">{t.editMessage}</h2>
            <button type="button" onClick={onCancel} className="text-xs font-medium text-slate-400">
              {t.cancel}
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold text-slate-400">{t.sender}</p>
              <div className="grid grid-cols-2 gap-2">
                {[["her", t.her], ["me", t.me]].map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setDraftSender(value)}
                    className={classNames(
                      "rounded-2xl px-3 py-3 text-xs font-semibold active:scale-95",
                      draftSender === value ? "bg-cyan-400 text-slate-950" : "bg-white/10 text-white"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-slate-400">{t.text}</p>
              <textarea
                value={draftText}
                onChange={(event) => setDraftText(event.target.value)}
                onFocus={(event) => setTimeout(() => event.target.scrollIntoView({ block: "center", behavior: "smooth" }), 80)}
                rows={6}
                className="max-h-[38dvh] w-full resize-none scroll-mt-24 rounded-2xl border border-white/10 bg-white/5 p-3 text-base leading-relaxed text-white outline-none focus:border-cyan-300/70"
              />
            </div>

            <button type="button" onClick={onSave} className="w-full rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 active:scale-95">
              {t.done}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BottomSheet(props) {
  const { activeTab, setActiveTab, t, messages, onAddText, onOpenAddImageSheet, onEditMessage, onDuplicateMessage, onDeleteMessage, onMoveMessage, onScrollTop, onScrollBottom, backgroundImage, setBackgroundImage, previewRatio, setPreviewRatio, characterAvatar, setCharacterAvatar, myAvatar, setMyAvatar, openCropper } = props;
  const [isExpanded, setIsExpanded] = useState(true);
  const tabContent = useMemo(() => ({ scene: [t.sceneTitle, t.sceneDesc], character: [t.characterTitle, t.characterDesc], chat: [t.chatTitle, t.chatDesc], style: [t.styleTitle, t.styleDesc], export: [t.exportTitle, t.exportDesc] }[activeTab]), [activeTab, t]);
  const tabs = ["scene", "character", "chat", "style", "export"];
  return (
    <section className="z-20 rounded-t-3xl border-t border-white/10 bg-slate-950/95 px-3 pb-4 pt-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <button type="button" onClick={() => setIsExpanded((value) => !value)} className="mx-auto mb-3 flex h-7 min-w-24 items-center justify-center gap-1 rounded-full bg-white/5 px-3 text-[11px] font-medium text-slate-300 active:scale-95"><span className="h-1 w-10 rounded-full bg-white/25" />{isExpanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}</button>
      <nav className="grid grid-cols-5 gap-1 rounded-2xl bg-white/5 p-1">{tabs.map((tab) => <button key={tab} type="button" onClick={() => setActiveTab(tab)} className={classNames("rounded-xl px-1.5 py-3 text-[11px] font-semibold transition active:scale-95", activeTab === tab ? "bg-cyan-400 text-slate-950" : "text-slate-300")}>{t.tabs[tab]}</button>)}</nav>
      {isExpanded && <div className="mt-3 max-h-[38vh] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.04] p-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"><h2 className="text-sm font-semibold text-white">{tabContent[0]}</h2><p className="mt-1 text-xs leading-relaxed text-slate-400">{tabContent[1]}</p><div className="mt-4">{activeTab === "scene" && <SceneTab t={t} backgroundImage={backgroundImage} setBackgroundImage={setBackgroundImage} previewRatio={previewRatio} setPreviewRatio={setPreviewRatio} openCropper={openCropper} />}{activeTab === "character" && <CharacterTab t={t} characterAvatar={characterAvatar} setCharacterAvatar={setCharacterAvatar} myAvatar={myAvatar} setMyAvatar={setMyAvatar} openCropper={openCropper} />}{activeTab === "chat" && <ChatTab t={t} messages={messages} onAddText={onAddText} onOpenAddImageSheet={onOpenAddImageSheet} onEditMessage={onEditMessage} onDuplicateMessage={onDuplicateMessage} onDeleteMessage={onDeleteMessage} onMoveMessage={onMoveMessage} onScrollTop={onScrollTop} onScrollBottom={onScrollBottom} />}{activeTab !== "scene" && activeTab !== "character" && activeTab !== "chat" && <div className="grid grid-cols-2 gap-2"><div className="rounded-2xl bg-white/5 p-3"><p className="text-[11px] text-slate-500">Preview ratio</p><p className="mt-1 text-sm font-semibold text-white">{previewRatio}</p></div><div className="rounded-2xl bg-white/5 p-3"><p className="text-[11px] text-slate-500">Phase</p><p className="mt-1 text-sm font-semibold text-white">3.6 / Image Options</p></div></div>}</div></div>}
    </section>
  );
}

export default function ChatSceneBuilderPhase1() {
  const [language, setLanguage] = useState("en");
  const [activeTab, setActiveTab] = useState("chat");
  const [messages, setMessages] = useState(initialMessages);
  const [editingMessage, setEditingMessage] = useState(null);
  const [draftText, setDraftText] = useState("");
  const [draftSender, setDraftSender] = useState("her");
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [previewRatio, setPreviewRatio] = useState("9:20");
  const [characterAvatar, setCharacterAvatar] = useState(null);
  const [myAvatar, setMyAvatar] = useState(null);
  const [cropConfig, setCropConfig] = useState(null);
  const [isAddImageOpen, setIsAddImageOpen] = useState(false);
  const [imageMessageSender, setImageMessageSender] = useState("her");
  const [imageMessageRatio, setImageMessageRatio] = useState("3:4");
  const chatScrollRef = useRef(null);
  const t = translations[language];

  const scrollChatToBottom = () => requestAnimationFrame(() => { const element = chatScrollRef.current; if (element) element.scrollTop = element.scrollHeight; });
  const scrollChatToTop = () => { const element = chatScrollRef.current; if (element) element.scrollTop = 0; };

  const handleAddText = (sender) => { setMessages((current) => [...current, { id: createId(), sender, type: "text", text: sender === "her" ? t.newHerMessage : t.newMyMessage }]); scrollChatToBottom(); };
  const handleAddImageFile = (imageUrl, sender = imageMessageSender) => { setMessages((current) => [...current, { id: createId(), sender, type: "image", imageUrl, caption: t.sampleImageCaption }]); scrollChatToBottom(); };
  const handleChooseImageMessage = (imageSrc, aspect) => { const sender = imageMessageSender; setIsAddImageOpen(false); setCropConfig({ title: t.cropChatImage, imageSrc, aspect, outputWidth: 1000, onApply: (croppedImage) => handleAddImageFile(croppedImage, sender) }); };
  const handleEditMessage = (message) => { setEditingMessage(message); setDraftSender(message.sender); setDraftText(message.type === "image" ? message.caption || "" : message.text || ""); };
  const handleSaveEdit = () => { if (!editingMessage) return; setMessages((current) => current.map((message) => message.id !== editingMessage.id ? message : message.type === "image" ? { ...message, sender: draftSender, caption: draftText } : { ...message, sender: draftSender, text: draftText })); setEditingMessage(null); setDraftText(""); };
  const handleDuplicateMessage = (id) => { setMessages((current) => { const index = current.findIndex((message) => message.id === id); if (index === -1) return current; const clone = { ...current[index], id: createId() }; return [...current.slice(0, index + 1), clone, ...current.slice(index + 1)]; }); scrollChatToBottom(); };
  const handleDeleteMessage = (id) => setMessages((current) => current.filter((message) => message.id !== id));
  const handleMoveMessage = (id, direction) => setMessages((current) => { const index = current.findIndex((message) => message.id === id); const nextIndex = index + direction; if (index === -1 || nextIndex < 0 || nextIndex >= current.length) return current; const next = [...current]; [next[index], next[nextIndex]] = [next[nextIndex], next[index]]; return next; });

  return (
    <div className="flex h-[100dvh] min-h-[640px] flex-col overflow-hidden bg-slate-950 text-white">
      <TopBar language={language} setLanguage={setLanguage} t={t} />
      <PreviewStage t={t} messages={messages} chatScrollRef={chatScrollRef} backgroundImage={backgroundImage} characterAvatar={characterAvatar} myAvatar={myAvatar} previewRatio={previewRatio} />
      <BottomSheet activeTab={activeTab} setActiveTab={setActiveTab} t={t} messages={messages} onAddText={handleAddText} onOpenAddImageSheet={() => setIsAddImageOpen(true)} onEditMessage={handleEditMessage} onDuplicateMessage={handleDuplicateMessage} onDeleteMessage={handleDeleteMessage} onMoveMessage={handleMoveMessage} onScrollTop={scrollChatToTop} onScrollBottom={scrollChatToBottom} backgroundImage={backgroundImage} setBackgroundImage={setBackgroundImage} previewRatio={previewRatio} setPreviewRatio={setPreviewRatio} characterAvatar={characterAvatar} setCharacterAvatar={setCharacterAvatar} myAvatar={myAvatar} setMyAvatar={setMyAvatar} openCropper={setCropConfig} />
      <AddImageSheet t={t} isOpen={isAddImageOpen} sender={imageMessageSender} setSender={setImageMessageSender} ratio={imageMessageRatio} setRatio={setImageMessageRatio} onChooseImage={handleChooseImageMessage} onCancel={() => setIsAddImageOpen(false)} />
      <CropModal t={t} cropConfig={cropConfig} onClose={() => setCropConfig(null)} />
      <EditMessageSheet t={t} message={editingMessage} draftText={draftText} setDraftText={setDraftText} draftSender={draftSender} setDraftSender={setDraftSender} onSave={handleSaveEdit} onCancel={() => setEditingMessage(null)} />
    </div>
  );
}
