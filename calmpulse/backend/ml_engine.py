import re
import json
import random
from datetime import datetime, timedelta

EMOTION_KEYWORDS = {
    'anxious': ['anxious','anxiety','worried','nervous','panic','scared','fear','dread','uneasy','restless'],
    'overwhelmed': ['overwhelmed','too much','cant cope','exhausted','drowning','crushed','buried'],
    'calm': ['calm','peaceful','relaxed','serene','comfortable','content','at ease','okay','fine'],
    'hopeful': ['hopeful','optimistic','positive','looking forward','excited','motivated','better'],
    'stressed': ['stressed','stress','pressure','deadline','rushing','tense','tight','frantic'],
    'numb': ['numb','empty','nothing','disconnected','blank','hollow','detached','dissociated'],
    'sad': ['sad','crying','tears','grief','loss','miss','lonely','depressed','down','hurt']
}

SEVERITY_WEIGHTS = {
    'calm': 1, 'hopeful': 1, 'numb': 2, 'sad': 3, 'anxious': 3, 'stressed': 4, 'overwhelmed': 5
}

def classify_emotion(text):
    text_lower = text.lower()
    scores = {label: 0 for label in EMOTION_KEYWORDS}
    for label, keywords in EMOTION_KEYWORDS.items():
        for kw in keywords:
            if kw in text_lower:
                scores[label] += 1
    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else 'neutral'

def predict_severity(emotion_label, anxiety_level, energy_level):
    base = SEVERITY_WEIGHTS.get(emotion_label, 2)
    score = base + (anxiety_level / 10) * 3 + ((10 - energy_level) / 10) * 2
    if score <= 3:
        return 'stable'
    elif score <= 5:
        return 'mild_distress'
    elif score <= 7:
        return 'elevated_distress'
    else:
        return 'high_strain'

def generate_ai_response(user_message, recent_entries, chat_history):
    context_clues = []
    dominant_tags = {}
    for entry in recent_entries[:5]:
        try:
            tags = json.loads(entry.get('tags', '[]')) if isinstance(entry.get('tags'), str) else entry.get('tags', [])
            for t in tags:
                dominant_tags[t] = dominant_tags.get(t, 0) + 1
        except Exception:
            pass

    top_tag = max(dominant_tags, key=dominant_tags.get) if dominant_tags else None
    recent_moods = [e.get('mood', '') for e in recent_entries[:3]]
    avg_anx = sum(e.get('anxiety_level', 5) for e in recent_entries[:5]) / max(len(recent_entries[:5]), 1)

    msg_lower = user_message.lower()

    if any(w in msg_lower for w in ['anxious','anxiety','panic','nervous','scared']):
        responses = [
            "I can hear the anxiety in your words. That feeling is real and valid. Let's breathe together — inhale for 4 counts, hold for 4, exhale for 4. You're safe right now. 🌙",
            "Anxiety can feel so overwhelming. Your nervous system is trying to protect you, even if it's overdoing it. What feels most scary right now — can you name it? Sometimes naming it shrinks it. ✦",
            f"I've noticed from your recent entries that anxiety has been visiting often. That takes so much energy. What do you think triggered it today? 💜"
        ]
    elif any(w in msg_lower for w in ['sad','crying','cry','tears','lonely','miss']):
        responses = [
            "I'm so sorry you're feeling this way. Sadness deserves space — you don't have to push it away. I'm here with you, quietly. 🌿",
            "Sadness is love with nowhere to go sometimes. It's okay to feel this. Is there something specific weighing on your heart today? 💜",
            "Thank you for trusting me with this. You're not alone in what you're feeling, even when it seems that way. 🌙"
        ]
    elif any(w in msg_lower for w in ['overwhelmed','too much','cant cope','exhausted','burnout']):
        context = f"You've been tagging '{top_tag}' frequently lately." if top_tag else "You've been carrying a lot."
        responses = [
            f"{context} That's a heavy load. Let's not try to solve everything right now — what's the ONE smallest thing that might give you a moment of relief? ✦",
            "When everything feels like too much, sometimes we need to shrink the world down to just this moment. Right now, you're okay. You're breathing. That's enough. 🌿",
            "Burnout sneaks up slowly and hits hard. Your mind and body are asking for rest. What does rest look like for you — not sleep necessarily, but true rest? 💜"
        ]
    elif any(w in msg_lower for w in ['good','great','happy','better','calm','peaceful','okay']):
        responses = [
            "I'm really glad to hear that. ✨ It's worth pausing to notice these moments — what made today feel different? Anchoring to good moments helps build resilience.",
            "That genuinely warms my heart. 🌙 You've been through some tough stretches recently, and this feels like a real shift. What contributed to feeling this way?",
            "This is beautiful to read. Please hold onto this feeling — even a screenshot or a note to your future self can help you return here when things get harder. ✦"
        ]
    elif any(w in msg_lower for w in ['help','what do i do','how do i','advice','suggest']):
        responses = [
            "I'm not able to give medical advice, but I can sit with you and explore this together. What feels most urgent right now — would grounding, breathing, or just talking help? 🌿",
            "I hear you reaching out, and that takes courage. I can offer some calming tools from the Toolkit, or we can just talk. What feels right? 💜",
            "Let's take this one gentle step at a time. You don't have to figure it all out tonight. What's one small thing that might make tomorrow morning feel a little softer? 🌙"
        ]
    else:
        if avg_anx > 6:
            responses = [
                f"I've been holding space for everything you've shared. Your anxiety levels have been elevated lately — how are you feeling compared to earlier this week? 💜",
                "Thank you for sharing that with me. I notice you've been carrying quite a bit lately. Is there anything specific that's been on your mind that you haven't written down yet? 🌙",
                "I'm here, listening. Sometimes just putting words to things — even messy, incomplete words — can release some of what we're holding. What's present for you right now? ✦"
            ]
        else:
            responses = [
                "Thank you for sharing that with me. I'm here, and I'm listening. How does it feel to say that out loud — or write it out? 🌿",
                "I appreciate you opening up. There's no right or wrong way to feel. What's been the most present emotion for you today? 💜",
                "I hear you. Every word you share here matters. Is there more you'd like to explore about this? 🌙"
            ]

    return random.choice(responses)

def get_pattern_insights(entries):
    if not entries:
        return []
    insights = []
    avg_anx = sum(e.get('anxiety_level', 5) for e in entries) / len(entries)
    avg_sleep = sum(e.get('sleep_quality', 5) for e in entries) / len(entries)
    avg_energy = sum(e.get('energy_level', 5) for e in entries) / len(entries)

    if avg_sleep < 5 and avg_anx > 6:
        insights.append({'type': 'warning', 'text': 'Sleep-linked anxiety detected — low sleep correlates with high anxiety in your entries.'})
    if avg_energy < 4:
        insights.append({'type': 'warning', 'text': 'Possible burnout cycle — energy has been consistently low.'})
    if avg_anx < 4:
        insights.append({'type': 'positive', 'text': 'Anxiety levels have been well-managed recently.'})
    if avg_sleep > 7:
        insights.append({'type': 'positive', 'text': 'Good sleep quality — this is strongly supporting your emotional stability.'})

    tag_freq = {}
    for e in entries:
        try:
            tags = json.loads(e.get('tags', '[]')) if isinstance(e.get('tags'), str) else e.get('tags', [])
            for t in tags:
                tag_freq[t] = tag_freq.get(t, 0) + 1
        except Exception:
            pass
    for tag, count in tag_freq.items():
        if count >= 3:
            insights.append({'type': 'neutral', 'text': f"Recurring theme: '{tag}' appears in {count} entries. This may be worth exploring."})

    return insights[:4]
