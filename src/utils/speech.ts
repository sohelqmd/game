export function speakText(text: string) {
  if (!("speechSynthesis" in window)) {
    console.warn("Text-to-Speech not supported");
    return;
  }

  // stop previous speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  utterance.rate = 0.9;   // speed
  utterance.pitch = 1;    // tone
  utterance.volume = 1;   // loudness

  window.speechSynthesis.speak(utterance);
}
