/* ══════════════════════════════════════════════════════════════
   VantageScript — AI-Powered Script Generation Engine
   ══════════════════════════════════════════════════════════════ */

(() => {
    'use strict';

    // ─── DOM References ───
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const els = {
        topicInput:      $('#topic-input'),
        charCount:       $('#char-count'),
        formatSelect:    $('#format-select'),
        toneButtons:     $('#tone-buttons'),
        formalitySlider: $('#formality-slider'),
        formalityValue:  $('#formality-value'),
        lengthButtons:   $('#length-buttons'),
        wordcountWrapper:$('#wordcount-wrapper'),
        wordcountInput:  $('#wordcount-input'),
        generateBtn:     $('#generate-btn'),
        generateLoader:  $('#generate-loader'),
        scriptEditor:    $('#script-editor'),
        editorEmptyState:$('#editor-empty-state'),
        outputPanel:     $('#output-panel'),
        actionBar:       $('#action-bar'),
        copyBtn:         $('#copy-btn'),
        exportPdfBtn:    $('#export-pdf-btn'),
        exportDocxBtn:   $('#export-docx-btn'),
        punchierBtn:     $('#punchier-btn'),
        readingTime:     $('#reading-time'),
        wordCount:       $('#word-count'),
        metaFormat:      $('#meta-format'),
        metaFormality:   $('#meta-formality'),
        engagementBar:   $('#engagement-bar'),
        engagementPct:   $('#engagement-pct'),
        clarityBar:      $('#clarity-bar'),
        clarityPct:      $('#clarity-pct'),
        persuasionBar:   $('#persuasion-bar'),
        persuasionPct:   $('#persuasion-pct'),
        emotionBar:      $('#emotion-bar'),
        emotionPct:      $('#emotion-pct'),
        toast:           $('#toast'),
        toastText:       $('#toast-text'),
        editorToolbar:   $('#editor-toolbar'),
        tipsList:        $('#tips-list'),
        themeToggle:     $('#theme-toggle'),
    };

    // ─── State ───
    const state = {
        tone: 'serious',
        length: 'short',
        formality: 5,
        isGenerating: false,
    };

    // ══════════════════════════════════════════════════════════════
    //  FORMAT TEMPLATES — The core script engine
    // ══════════════════════════════════════════════════════════════

    const FORMAT_TEMPLATES = {
        tiktok: {
            name: 'TikTok / Reels',
            sections: ['🎣 HOOK', '📱 BODY', '📢 CALL TO ACTION'],
            tips: [
                'Start with a pattern interrupt — shock, question, or bold statement',
                'Keep sentences punchy: 5-10 words max per line',
                'End with a clear, urgent CTA ("Follow for Part 2!")',
                'Use verbal hooks like "Wait for it…" or "Here\'s what nobody tells you"',
            ],
        },
        youtube: {
            name: 'YouTube',
            sections: ['🎬 INTRO / HOOK', '📖 MAIN CONTENT', '🔚 OUTRO / CTA'],
            tips: [
                'Hook viewers in the first 5 seconds with a payoff promise',
                'Use chapter-style transitions ("Now here\'s the interesting part…")',
                'End with a double CTA: subscribe + next video recommendation',
                'Add "pattern interrupt" moments every 30-60 seconds',
            ],
        },
        essay: {
            name: 'Essay (Academic)',
            sections: ['📝 THESIS STATEMENT', '📄 INTRODUCTION', '🔍 BODY PARAGRAPH 1', '🔍 BODY PARAGRAPH 2', '🔍 BODY PARAGRAPH 3', '✅ CONCLUSION'],
            tips: [
                'State your thesis clearly in the first paragraph',
                'Use topic sentences to begin each body paragraph',
                'Support claims with evidence and citations',
                'Conclude by restating your thesis in a new light',
            ],
        },
        thesis: {
            name: 'Thesis (Formal Outline)',
            sections: ['📋 ABSTRACT', '1️⃣ INTRODUCTION', '2️⃣ LITERATURE REVIEW', '3️⃣ METHODOLOGY', '4️⃣ ANALYSIS / RESULTS', '5️⃣ DISCUSSION', '6️⃣ CONCLUSION', '📚 REFERENCES'],
            tips: [
                'Keep the abstract under 250 words',
                'Cite at least 3 contrasting viewpoints in the literature review',
                'Clearly state the research gap your work fills',
                'Separate results from interpretation in your discussion',
            ],
        },
        keynote: {
            name: 'Keynote Speech',
            sections: ['🎤 OPENING / HOOK', '🌟 KEY MESSAGE 1', '🌟 KEY MESSAGE 2', '🌟 KEY MESSAGE 3', '💡 MEMORABLE CLOSE'],
            tips: [
                'Open with a personal story or surprising statistic',
                'Follow the "rule of three" for key messages',
                'Use pauses for emphasis — they\'re your secret weapon',
                'End with an emotional call to action that lingers',
            ],
        },
        pitch: {
            name: 'Business Pitch',
            sections: ['⚡ ELEVATOR HOOK', '😤 PROBLEM STATEMENT', '💡 SOLUTION', '📊 MARKET OPPORTUNITY', '🏆 COMPETITIVE ADVANTAGE', '💰 ASK / NEXT STEPS'],
            tips: [
                'Lead with the problem, not your solution',
                'Use concrete numbers: market size, traction, projections',
                'Address "Why now?" and "Why you?"',
                'End with a clear, specific ask',
            ],
        },
        meeting: {
            name: 'Meeting Script',
            sections: ['👋 OPENING & AGENDA', '📌 KEY DISCUSSION POINTS', '🗣️ ACTION ITEMS', '📅 WRAP-UP & NEXT STEPS'],
            tips: [
                'Start with a clear agenda and time expectations',
                'Assign owners and deadlines for every action item',
                'Leave 5 minutes at the end for questions',
                'Send a written summary within 24 hours',
            ],
        },
    };

    // ══════════════════════════════════════════════════════════════
    //  TONE MODIFIERS
    // ══════════════════════════════════════════════════════════════

    const TONE_CONFIG = {
        funny: {
            adjectives: ['hilarious', 'wild', 'ridiculous', 'absurd'],
            openings: [
                'Okay, buckle up because this is gonna be a ride…',
                'So here\'s the thing nobody asked about, but I\'m telling you anyway…',
                'Let me paint you a picture. A beautiful, slightly chaotic picture…',
                'You know what keeps me up at night? This.',
            ],
            transitions: ['But wait, it gets better…', 'And here\'s where things get spicy…', 'Plot twist:'],
            closings: ['And that\'s the tea. ☕', 'You\'re welcome. Now go forth and prosper.', 'If this didn\'t make you smile, check your pulse.'],
        },
        serious: {
            adjectives: ['critical', 'essential', 'significant', 'impactful'],
            openings: [
                'This is a topic that demands our full attention.',
                'Let\'s address something that matters deeply.',
                'There\'s a conversation we need to have — and it starts here.',
                'The importance of this cannot be overstated.',
            ],
            transitions: ['Furthermore,', 'Building on this foundation,', 'The evidence clearly shows that'],
            closings: ['The path forward is clear.', 'This is our moment to act with purpose.', 'The decision is ours — and it matters.'],
        },
        inspirational: {
            adjectives: ['transformative', 'extraordinary', 'remarkable', 'powerful'],
            openings: [
                'Imagine a world where this wasn\'t just possible — it was inevitable.',
                'Every great journey starts with a single, bold step.',
                'What if I told you that everything you need is already within you?',
                'This is the moment you\'ve been waiting for.',
            ],
            transitions: ['And here\'s the beautiful part…', 'This is where the magic happens…', 'But it doesn\'t stop there…'],
            closings: ['Now go out and make it happen. The world is waiting.', 'Your story isn\'t over. This is just the beginning.', 'Believe it. Build it. Become it.'],
        },
        sarcastic: {
            adjectives: ['obviously groundbreaking', 'totally unprecedented', 'shockingly original', 'surprisingly obvious'],
            openings: [
                'Oh good, another thing the world definitely needed.',
                'Brace yourselves — I\'m about to say something revolutionary. Or not.',
                'Fun fact that absolutely no one asked for:',
                'So apparently, this is a thing. Let\'s unpack it, shall we?',
            ],
            transitions: ['But wait, there\'s more (because of course there is)…', 'Shockingly,', 'In a twist that surprises absolutely no one,'],
            closings: ['You\'re welcome for this enlightening experience.', 'And that\'s the story. Try to contain your excitement.', 'Standing ovation not required, but appreciated.'],
        },
    };

    // ══════════════════════════════════════════════════════════════
    //  FORMALITY LEVELS
    // ══════════════════════════════════════════════════════════════

    const FORMALITY_STYLES = {
        1: { label: 'Super Casual', transform: (t) => t.replace(/\. /g, '... ').replace(/However/g, 'But like').replace(/Therefore/g, 'So basically').replace(/In conclusion/gi, 'Anyway') },
        2: { label: 'Very Casual', transform: (t) => t.replace(/Furthermore/g, 'Also').replace(/significant/g, 'big deal') },
        3: { label: 'Casual', transform: (t) => t },
        4: { label: 'Conversational', transform: (t) => t },
        5: { label: 'Neutral', transform: (t) => t },
        6: { label: 'Professional', transform: (t) => t },
        7: { label: 'Formal', transform: (t) => t },
        8: { label: 'Very Formal', transform: (t) => t.replace(/\bget\b/g, 'obtain').replace(/\bbig\b/g, 'substantial') },
        9: { label: 'Highly Academic', transform: (t) => t.replace(/\bshow\b/g, 'demonstrate').replace(/\bhuge\b/g, 'considerable') },
        10: { label: 'Academic Journal', transform: (t) => t.replace(/\buse\b/g, 'utilize').replace(/\babout\b/g, 'regarding').replace(/\bstart\b/g, 'commence') },
    };

    // ══════════════════════════════════════════════════════════════
    //  WORD COUNT TARGETS
    // ══════════════════════════════════════════════════════════════

    const LENGTH_CONFIG = {
        short:     { words: 120, label: 'Under 60s (~120 words)' },
        medium:    { words: 600, label: '3-5 Minutes (~600 words)' },
        wordcount: { words: 500, label: 'Custom Word Count' },
    };

    // ══════════════════════════════════════════════════════════════
    //  SCRIPT GENERATION ENGINE
    // ══════════════════════════════════════════════════════════════

    async function generateScriptWithAI(topic, format, tone, formality, lengthType, wordTarget) {
        const apiKey = localStorage.getItem('vs_api_key') || '';
        const provider = localStorage.getItem('vs_api_provider') || 'gemini';

        if (!apiKey) {
            // Fallback to offline
            return generateScript(topic, format, tone, formality, lengthType, wordTarget);
        }

        const templateName = FORMAT_TEMPLATES[format]?.name || format;
        const lengthTarget = lengthType === 'wordcount' ? wordTarget + ' words' : LENGTH_CONFIG[lengthType].label;
        const toneLabel = tone.charAt(0).toUpperCase() + tone.slice(1);
        const formalityLabel = FORMALITY_STYLES[formality]?.label || formality;

        const prompt = `You are an expert scriptwriter. Create a script based on the following parameters:
Topic/Notes: ${topic}
Format: ${templateName}
Tone: ${toneLabel}
Formality Level: ${formalityLabel} (on a scale of 1 to 10, this is ${formality})
Target Length: ${lengthTarget}

Requirements:
- Your response MUST be ONLY valid HTML.
- Do NOT wrap your response in \`\`\`html blocks.
- Output raw HTML without any backticks, no code block wrapper.
- Use <h2> tags for section headings.
- Use <p> tags for paragraphs.
- Use <strong>, <em>, <ul>, and <li> where appropriate for emphasis and structure.
- Do NOT include any conversational intro/outro like "Here is your script" or "Enjoy!". Just output the raw HTML snippet.`;

        if (provider === 'gemini') {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system_instruction: { parts: [{ text: "You are an expert scriptwriter. Output strictly HTML without markdown formatting." }] },
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.7 }
                })
            });
            if (!res.ok) throw new Error("Gemini API Error: " + (await res.text()));
            const data = await res.json();
            let text = data.candidates[0].content.parts[0].text;
            return text.replace(/```html\n?/g, '').replace(/```\n?/g, '');
        } else if (provider === 'openai') {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: 'You are an expert scriptwriter. Output only the requested HTML script. DO NOT output markdown code blocks. Output raw HTML only.' },
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.7
                })
            });
            if (!res.ok) throw new Error("OpenAI API Error: " + (await res.text()));
            const data = await res.json();
            let text = data.choices[0].message.content;
            return text.replace(/```html\n?/g, '').replace(/```\n?/g, '');
        }
        
        return "<p>Error: Invalid provider.</p>";
    }

    function generateScript(topic, format, tone, formality, lengthType, wordTarget) {
        const template = FORMAT_TEMPLATES[format];
        const toneData = TONE_CONFIG[tone];
        const targetWords = lengthType === 'wordcount' ? (wordTarget || 500) : LENGTH_CONFIG[lengthType].words;
        const wordsPerSection = Math.floor(targetWords / template.sections.length);

        const formalityLevel = parseInt(formality);
        const topicClean = topic.trim();

        // Build topic sentences from notes
        const topicSentences = topicClean
            .split(/[\n.!?]+/)
            .map(s => s.trim())
            .filter(s => s.length > 3);

        const mainTopic = topicSentences[0] || topicClean;
        const supportingPoints = topicSentences.slice(1);

        let scriptHTML = '';

        template.sections.forEach((section, idx) => {
            scriptHTML += `<h2>${section}</h2>`;

            let sectionContent = '';

            if (idx === 0) {
                // Opening section
                const opening = toneData.openings[Math.floor(Math.random() * toneData.openings.length)];
                sectionContent = `<p>${opening}</p>`;
                sectionContent += `<p>${generateSectionContent(mainTopic, supportingPoints, toneData, formalityLevel, wordsPerSection, 'opening', format)}</p>`;
            } else if (idx === template.sections.length - 1) {
                // Closing section
                const closing = toneData.closings[Math.floor(Math.random() * toneData.closings.length)];
                sectionContent = `<p>${generateSectionContent(mainTopic, supportingPoints, toneData, formalityLevel, wordsPerSection, 'closing', format)}</p>`;
                sectionContent += `<p><strong>${closing}</strong></p>`;
            } else {
                // Middle sections
                const transition = toneData.transitions[Math.floor(Math.random() * toneData.transitions.length)];
                sectionContent = `<p>${transition} ${generateSectionContent(mainTopic, supportingPoints, toneData, formalityLevel, wordsPerSection, 'body', format)}</p>`;
            }

            // Apply formality transform
            if (FORMALITY_STYLES[formalityLevel]) {
                sectionContent = FORMALITY_STYLES[formalityLevel].transform(sectionContent);
            }

            scriptHTML += sectionContent;
        });

        return scriptHTML;
    }

    function generateSectionContent(mainTopic, supportingPoints, toneData, formality, targetWords, position, format) {
        const adj = toneData.adjectives[Math.floor(Math.random() * toneData.adjectives.length)];
        const adj2 = toneData.adjectives[Math.floor(Math.random() * toneData.adjectives.length)];
        const point = supportingPoints.length > 0 
            ? supportingPoints[Math.floor(Math.random() * supportingPoints.length)] 
            : '';

        const contentBlocks = {
            opening: {
                tiktok: [
                    `Let's talk about ${mainTopic}. This is ${adj} and here's why you need to pay attention right now.${point ? ` ${point}.` : ''} Most people get this completely wrong, but by the end of this, you'll know exactly what to do.`,
                    `Stop scrolling. ${mainTopic} — this is the ${adj} thing that everyone's sleeping on.${point ? ` Here's the deal: ${point}.` : ''} Trust me, you don't want to miss this.`,
                    `POV: You just discovered the most ${adj} thing about ${mainTopic}.${point ? ` ${point}` : ''} And once you know this, there's no going back.`,
                ],
                youtube: [
                    `Welcome back! Today we're diving deep into ${mainTopic}, and I promise you, this is going to be ${adj}. ${point ? `We'll cover: ${point}. ` : ''}If you find this valuable, smash that like button and let's get started.`,
                    `What's up everyone! In this video, I'm breaking down everything you need to know about ${mainTopic}. This is genuinely ${adj} content.${point ? ` We'll explore ${point}.` : ''} Stick around until the end — that's where the gold is.`,
                ],
                essay: [
                    `${mainTopic} represents a ${adj} area of study that continues to shape our understanding. This essay examines the key aspects and implications of this topic.${point ? ` Specifically, it explores ${point}.` : ''} Through careful analysis, we can develop a deeper comprehension of its significance.`,
                    `The subject of ${mainTopic} has garnered ${adj} attention in recent discourse. This analysis presents a comprehensive examination of its various dimensions.${point ? ` Central to this discussion is ${point}.` : ''}`,
                ],
                thesis: [
                    `This research investigates ${mainTopic}, a topic of ${adj} importance to the field. The study aims to provide a rigorous examination of existing literature, present novel findings, and contribute meaningfully to the academic conversation.${point ? ` Specifically, this work addresses ${point}.` : ''}`,
                ],
                keynote: [
                    `Good [morning/afternoon/evening]. I want to start by asking you a question. When was the last time you truly thought about ${mainTopic}? Because what I'm about to share is ${adj}. ${point ? `Today, I'll show you ${point}.` : ''} And it just might change the way you see everything.`,
                    `Thank you all for being here. Today, I'm going to talk about something ${adj}: ${mainTopic}.${point ? ` We'll explore ${point}.` : ''} By the time we finish, I believe you'll see this in an entirely new light.`,
                ],
                pitch: [
                    `Here's a number that should stop you in your tracks: [relevant stat about ${mainTopic}]. The problem is ${adj}, the opportunity is massive, and we've built the solution.${point ? ` ${point}.` : ''} Let me show you why this matters right now.`,
                    `Every day, [target audience] struggles with ${mainTopic}. It's a ${adj} problem that costs [time/money/opportunity].${point ? ` ${point}.` : ''} We're here to change that — and we're ready to scale.`,
                ],
                meeting: [
                    `Thank you all for joining. Today's meeting focuses on ${mainTopic}. We have a ${adj} agenda to cover.${point ? ` Key items include: ${point}.` : ''} Let's make sure we use our time wisely and walk away with clear action items.`,
                ],
            },
            body: {
                tiktok: [
                    `Here's what makes ${mainTopic} so ${adj}: it's not just about the surface level. The real insight is that ${point || 'most people miss the bigger picture'}. Think about it — when you apply this correctly, everything changes. The key is consistency and understanding the fundamentals.`,
                    `The real secret about ${mainTopic}? It's ${adj2}. ${point ? point + '.' : 'Most people overcomplicate this.'} Here's the simple truth: focus on what actually moves the needle. Cut the noise, stick to what works, and watch the results speak for themselves.`,
                ],
                youtube: [
                    `Now let's get into the core of ${mainTopic}. This is where it gets really ${adj}. ${point ? `First, let's address ${point}. ` : ''}There are several layers to unpack here, and understanding each one is going to give you a massive advantage. Let me break it down step by step so nothing gets lost. The first thing you need to understand is the foundation — without it, everything else falls apart.`,
                    `Here's where things get really ${adj2} with ${mainTopic}. ${point || 'Let me walk you through the process.'} The beauty of this approach is its simplicity once you understand the underlying principles. Most creators and professionals miss this because they're focused on the wrong metrics. Let me show you what actually matters.`,
                ],
                essay: [
                    `The examination of ${mainTopic} reveals several ${adj} dimensions. ${point ? `Notably, ${point}. ` : ''}Scholarly research consistently demonstrates the multifaceted nature of this subject. When we analyze the available evidence, patterns emerge that support a nuanced understanding. It is through this lens that we can appreciate both the complexity and the clarity of the topic at hand.`,
                    `A deeper analysis of ${mainTopic} uncovers ${adj2} connections between theory and practice. ${point ? `As evidenced by ${point}, ` : ''}the relationship between these elements creates a framework for understanding. Previous research has established foundational principles that continue to inform current thinking, while new perspectives challenge us to reconsider established assumptions.`,
                ],
                thesis: [
                    `Analysis of the data related to ${mainTopic} reveals ${adj} findings. ${point ? `This is particularly evident in the context of ${point}. ` : ''}The methodological approach employed in this study ensures rigorous examination of the variables. Preliminary results indicate statistically significant correlations that warrant further investigation. These findings contribute to the existing body of knowledge by offering novel insights into previously unexplored dimensions.`,
                ],
                keynote: [
                    `Now, here's the part that really excites me about ${mainTopic}. It's ${adj}. ${point ? `Consider this: ${point}. ` : ''}When I first discovered this, it changed my entire perspective. And the reason it's so powerful is because it doesn't just apply to one area of your life — it applies to everything. Let me share a story that illustrates this perfectly...`,
                    `The second key insight about ${mainTopic} is perhaps the most ${adj2}. ${point || 'It challenges everything we thought we knew.'} I've seen this principle transform teams, organizations, and individuals. The data supports it, the anecdotes confirm it, and the potential is limitless.`,
                ],
                pitch: [
                    `Our solution to the ${mainTopic} problem is ${adj}. ${point ? `We've validated this through ${point}. ` : ''}The market is ready — early adopters are already seeing [X]% improvement. Our technology stack gives us a ${adj2} competitive moat, and our unit economics prove we can scale profitably. Here are the numbers: [insert traction metrics].`,
                    `What makes our approach to ${mainTopic} ${adj2} is the combination of technology and insight. ${point ? `${point} is our key differentiator. ` : ''}We've built something that doesn't just solve the problem — it transforms the entire workflow. Our customers consistently report [X]% gains in efficiency, and our retention rate speaks for itself.`,
                ],
                meeting: [
                    `Let's discuss the key developments regarding ${mainTopic}. This is a ${adj} update: ${point || 'here\'s where we stand and what\'s next'}. I want to make sure we align on priorities and identify any blockers. Open question: does anyone have concerns or dependencies we should address before moving forward?`,
                    `Moving to the next agenda item on ${mainTopic}: ${point || 'we have several action items to review'}. The progress so far has been ${adj2}, and I want to recognize the team's effort. However, there are areas where we need to course-correct. Let's identify those now.`,
                ],
            },
            closing: {
                tiktok: [
                    `So that's the truth about ${mainTopic}. If this hit different, save this for later and follow for more ${adj} content like this. Drop a 🔥 in the comments if you learned something. Part 2 coming soon — you don't want to miss it.`,
                    `And there it is. ${mainTopic} explained in under 60 seconds. Follow for more content like this, share this with someone who needs to hear it, and let me know in the comments: what topic should I cover next?`,
                ],
                youtube: [
                    `And that covers everything you need to know about ${mainTopic}. If you found this ${adj}, smash that like button — it genuinely helps the channel. Subscribe and hit the bell so you don't miss the next video where we go even deeper. Drop a comment below telling me your biggest takeaway. Until next time — stay curious, stay creative, and I'll see you in the next one!`,
                ],
                essay: [
                    `In conclusion, the exploration of ${mainTopic} has demonstrated its ${adj} significance across multiple dimensions. ${point ? `As shown through the analysis of ${point}, ` : ''}the evidence supports a comprehensive understanding that acknowledges both complexity and nuance. Future research should continue to examine these themes, as the implications remain both practically relevant and theoretically enriching.`,
                ],
                thesis: [
                    `This research has provided a ${adj} examination of ${mainTopic}. The findings contribute to the existing body of knowledge and open avenues for future investigation. ${point ? `Specifically, the analysis of ${point} offers novel insights. ` : ''}Limitations of this study should be addressed in subsequent research, and the implications for both theory and practice warrant continued scholarly attention.`,
                ],
                keynote: [
                    `So here's my challenge to you. Take what you've learned today about ${mainTopic} and do something ${adj} with it. Don't wait for the perfect moment. Don't wait for permission. Start today. Start now. Because the world doesn't need more spectators — it needs more people willing to step up and make a difference. Thank you.`,
                ],
                pitch: [
                    `We're raising [$ amount] to accelerate our ${mainTopic} solution. With this funding, we'll [key milestones]. The opportunity is ${adj}, the team is proven, and the timing is right. We'd love to have you on this journey. Let's schedule a deeper dive — I'm confident the numbers will speak for themselves.`,
                ],
                meeting: [
                    `To recap today's discussion on ${mainTopic}: [list key decisions]. Action items have been assigned with deadlines. If anyone has additional thoughts, please share them in Slack by [deadline]. Our next meeting is [date]. Thanks for your time and focus, everyone.`,
                ],
            },
        };

        const pool = contentBlocks[position]?.[format] || contentBlocks[position]?.['tiktok'] || [];
        const selected = pool[Math.floor(Math.random() * pool.length)] || `Continue developing your thoughts on ${mainTopic} here. Consider the ${adj} aspects and how they relate to your audience.`;

        return selected;
    }

    // ══════════════════════════════════════════════════════════════
    //  "MAKE IT PUNCHIER" ENGINE
    // ══════════════════════════════════════════════════════════════

    async function makePunchier(html) {
        const apiKey = localStorage.getItem('vs_api_key') || '';
        const provider = localStorage.getItem('vs_api_provider') || 'gemini';

        if (!apiKey) {
            // Offline fallback
            let text = html;
            text = text.replace(/([^<>]{100,?})\.\s/g, (match) => {
                const parts = match.split(', ');
                if (parts.length > 2) {
                    return parts.slice(0, 2).join(', ') + '.\n\n' + parts.slice(2).join(', ');
                }
                return match;
            });
            const powerSwaps = [
                [/\bgood\b/gi, '**great**'],
                [/\bnice\b/gi, '**incredible**'],
                [/\bvery\b/gi, '**remarkably**'],
                [/\bimportant\b/gi, '**crucial**'],
                [/\bbig\b/gi, '**massive**'],
                [/\bchange\b/gi, '**transform**'],
                [/\bhelp\b/gi, '**empower**'],
            ];
            powerSwaps.forEach(([p, r]) => text = text.replace(p, r));
            text = text.replace(/Here's the (thing|truth|secret|reality)/gi, '<strong>Here\'s the $1</strong>');
            const hooks = [
                '<p><em>💡 But here\'s what most people miss…</em></p>',
                '<p><em>⚡ And this is where it gets really interesting…</em></p>',
                '<p><em>🎯 Pay close attention to this next part…</em></p>',
            ];
            const paragraphs = text.split('</p>');
            if (paragraphs.length > 3) {
                paragraphs.splice(Math.floor(paragraphs.length / 2), 0, hooks[Math.floor(Math.random() * hooks.length)]);
            }
            text = paragraphs.join('</p>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
            return text;
        }

        const prompt = `You are an expert copywriter. Take the following script and make it dramatically more "punchy", engaging, and impactful.
Rewrite sections to improve the hook, add powerful verbs, and shorten unnecessarily long sentences. Keep the core message but make it pop.

Requirements:
- Your response MUST be ONLY valid HTML.
- Do NOT wrap your response in \`\`\`html blocks.
- Output raw HTML without any backticks, no code block wrapper.
- Use <h2> for headings and <p> for paragraphs.
- Use <strong> or <em> for emphasis.
- Do NOT include any intro/outro talk.

Here is the script to rewrite:
${html}`;

        if (provider === 'gemini') {
            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system_instruction: { parts: [{ text: "You are an expert script editor. Output strictly HTML without markdown formatting." }] },
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.8 }
                })
            });
            if (!res.ok) throw new Error("Gemini API Error");
            const data = await res.json();
            return data.candidates[0].content.parts[0].text.replace(/```html\n?/g, '').replace(/```\n?/g, '');
        } else if (provider === 'openai') {
            const res = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini',
                    messages: [
                        { role: 'system', content: 'You are an expert editor. Output only the requested HTML. DO NOT output markdown code blocks. Output raw HTML only.' },
                        { role: 'user', content: prompt }
                    ],
                    temperature: 0.8
                })
            });
            if (!res.ok) throw new Error("OpenAI API Error");
            const data = await res.json();
            return data.choices[0].message.content.replace(/```html\n?/g, '').replace(/```\n?/g, '');
        }
        return html;
    }

    // ══════════════════════════════════════════════════════════════
    //  METADATA ANALYSIS
    // ══════════════════════════════════════════════════════════════

    function analyzeScript() {
        const text = els.scriptEditor.innerText || '';
        const words = text.trim().split(/\s+/).filter(w => w.length > 0);
        const wordCount = words.length;

        // Reading time (avg 150 WPM for speaking, 238 for reading)
        const speakingMinutes = wordCount / 150;
        const readingMinutes = wordCount / 238;
        let readingTimeStr;
        if (readingMinutes < 1) {
            readingTimeStr = `${Math.ceil(readingMinutes * 60)}s read · ${Math.ceil(speakingMinutes * 60)}s spoken`;
        } else {
            readingTimeStr = `${readingMinutes.toFixed(1)} min read · ${speakingMinutes.toFixed(1)} min spoken`;
        }

        els.readingTime.textContent = readingTimeStr;
        els.wordCount.textContent = wordCount.toLocaleString();

        // Tone analysis (heuristic-based)
        const lowerText = text.toLowerCase();

        // Engagement score
        const engagementSignals = ['you', 'your', '?', '!', 'imagine', 'discover', 'secret', 'amazing', 'incredible', 'stop', 'wait', 'listen'];
        const engagementHits = engagementSignals.reduce((count, signal) => {
            return count + (lowerText.split(signal).length - 1);
        }, 0);
        const engagement = Math.min(98, Math.max(15, Math.round((engagementHits / Math.max(wordCount, 1)) * 500)));

        // Clarity score
        const avgSentenceLen = words.length / Math.max(1, (text.match(/[.!?]+/g) || []).length);
        const clarity = Math.min(98, Math.max(20, Math.round(100 - (avgSentenceLen - 15) * 3)));

        // Persuasion score
        const persuasionSignals = ['because', 'proven', 'evidence', 'result', 'guarantee', 'must', 'need', 'benefit', 'advantage', 'transform', 'powerful'];
        const persuasionHits = persuasionSignals.reduce((count, signal) => {
            return count + (lowerText.split(signal).length - 1);
        }, 0);
        const persuasion = Math.min(98, Math.max(10, Math.round((persuasionHits / Math.max(wordCount, 1)) * 600)));

        // Emotion score
        const emotionSignals = ['love', 'hate', 'fear', 'joy', 'hope', 'dream', 'passion', 'heart', 'soul', 'believe', 'feel', '!', 'wow', 'incredible', 'amazing'];
        const emotionHits = emotionSignals.reduce((count, signal) => {
            return count + (lowerText.split(signal).length - 1);
        }, 0);
        const emotion = Math.min(98, Math.max(10, Math.round((emotionHits / Math.max(wordCount, 1)) * 550)));

        animateBar(els.engagementBar, els.engagementPct, engagement);
        animateBar(els.clarityBar, els.clarityPct, clarity);
        animateBar(els.persuasionBar, els.persuasionPct, persuasion);
        animateBar(els.emotionBar, els.emotionPct, emotion);

        // Update format & formality meta
        const formatKey = els.formatSelect.value;
        els.metaFormat.textContent = FORMAT_TEMPLATES[formatKey]?.name || formatKey;
        els.metaFormality.textContent = `${state.formality} / 10 · ${FORMALITY_STYLES[state.formality]?.label || ''}`;
    }

    function animateBar(barEl, pctEl, value) {
        barEl.style.width = value + '%';
        pctEl.textContent = value + '%';

        // Color the bar based on score
        if (value >= 70) {
            barEl.style.background = 'linear-gradient(90deg, #34d399, #10b981)';
        } else if (value >= 40) {
            barEl.style.background = 'var(--accent-gradient-vivid)';
        } else {
            barEl.style.background = 'linear-gradient(90deg, #f59e0b, #f97316)';
        }
    }

    // ══════════════════════════════════════════════════════════════
    //  TYPING ANIMATION
    // ══════════════════════════════════════════════════════════════

    async function typewriterEffect(html, container) {
        container.innerHTML = '';
        
        // Parse HTML into chunks
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        
        const nodes = Array.from(tempDiv.childNodes);
        
        for (const node of nodes) {
            if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.tagName === 'H2') {
                    const h2 = document.createElement('h2');
                    container.appendChild(h2);
                    await typeText(h2, node.textContent, 15);
                    await sleep(100);
                } else if (node.tagName === 'P') {
                    const p = document.createElement('p');
                    p.innerHTML = node.innerHTML;
                    p.style.opacity = '0';
                    p.style.transform = 'translateY(8px)';
                    container.appendChild(p);
                    
                    // Animate in
                    await sleep(60);
                    p.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    p.style.opacity = '1';
                    p.style.transform = 'translateY(0)';
                    await sleep(150);
                }
            }
            
            // Keep scrolling to bottom
            container.scrollTop = container.scrollHeight;
        }
    }

    function typeText(element, text, speed) {
        return new Promise((resolve) => {
            let i = 0;
            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor';
            element.appendChild(cursor);
            
            const interval = setInterval(() => {
                if (i < text.length) {
                    cursor.before(text[i]);
                    i++;
                } else {
                    clearInterval(interval);
                    cursor.remove();
                    resolve();
                }
            }, speed);
        });
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // ══════════════════════════════════════════════════════════════
    //  EXPORT FUNCTIONS
    // ══════════════════════════════════════════════════════════════

    function copyToClipboard() {
        const text = els.scriptEditor.innerText;
        if (!text.trim()) {
            showToast('Nothing to copy — generate a script first!');
            return;
        }
        navigator.clipboard.writeText(text).then(() => {
            showToast('✅ Copied to clipboard!');
        }).catch(() => {
            // Fallback
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('✅ Copied to clipboard!');
        });
    }

    function exportPDF() {
        const content = els.scriptEditor.innerHTML;
        if (!content.trim()) {
            showToast('Nothing to export — generate a script first!');
            return;
        }

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>VantageScript Export</title>
                <style>
                    body { font-family: 'Georgia', 'Times New Roman', serif; max-width: 700px; margin: 40px auto; padding: 20px; color: #1a1a1a; line-height: 1.8; }
                    h2 { color: #6d28d9; font-size: 1.3rem; margin: 1.5em 0 0.5em; border-bottom: 2px solid #e5e7eb; padding-bottom: 0.3em; }
                    p { margin-bottom: 1em; }
                    strong { color: #4c1d95; }
                    blockquote { border-left: 3px solid #8b5cf6; padding-left: 1em; color: #555; font-style: italic; }
                    .header { text-align: center; margin-bottom: 2em; padding-bottom: 1em; border-bottom: 3px solid #8b5cf6; }
                    .header h1 { color: #6d28d9; font-size: 1.5rem; }
                    .header p { color: #888; font-size: 0.85rem; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>VantageScript Export</h1>
                    <p>Generated on ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
                ${content}
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.onload = () => {
            printWindow.print();
        };
        showToast('📄 PDF export opened — use your browser\'s print dialog');
    }

    function exportDOCX() {
        const content = els.scriptEditor.innerHTML;
        if (!content.trim()) {
            showToast('Nothing to export — generate a script first!');
            return;
        }

        // Generate a proper DOCX-compatible HTML file (Word can open HTML)
        const htmlContent = `
            <html xmlns:o="urn:schemas-microsoft-com:office:office"
                  xmlns:w="urn:schemas-microsoft-com:office:word"
                  xmlns="http://www.w3.org/TR/REC-html40">
            <head>
                <meta charset="utf-8">
                <title>VantageScript Export</title>
                <style>
                    body { font-family: Calibri, sans-serif; font-size: 11pt; line-height: 1.6; color: #222; }
                    h2 { color: #6d28d9; font-size: 14pt; margin-top: 18pt; margin-bottom: 6pt; }
                    p { margin-bottom: 6pt; }
                </style>
            </head>
            <body>
                <h1 style="color: #6d28d9; text-align: center;">VantageScript Export</h1>
                <p style="text-align: center; color: #888;">Generated: ${new Date().toLocaleDateString()}</p>
                <hr/>
                ${content}
            </body>
            </html>
        `;

        const blob = new Blob([htmlContent], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `VantageScript_${Date.now()}.doc`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('📝 DOCX file downloaded!');
    }

    // ══════════════════════════════════════════════════════════════
    //  TOAST
    // ══════════════════════════════════════════════════════════════

    let toastTimer;
    function showToast(message) {
        els.toastText.textContent = message;
        els.toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            els.toast.classList.remove('show');
        }, 3000);
    }

    // ══════════════════════════════════════════════════════════════
    //  EVENT LISTENERS
    // ══════════════════════════════════════════════════════════════

    // Character count
    els.topicInput.addEventListener('input', () => {
        els.charCount.textContent = els.topicInput.value.length;
    });

    // Tone buttons
    els.toneButtons.addEventListener('click', (e) => {
        const btn = e.target.closest('.tone-btn');
        if (!btn) return;
        
        $$('.tone-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.tone = btn.dataset.tone;
        
        // Animate
        btn.style.transform = 'scale(0.92)';
        setTimeout(() => btn.style.transform = '', 150);
    });

    // Formality slider
    els.formalitySlider.addEventListener('input', () => {
        state.formality = parseInt(els.formalitySlider.value);
        els.formalityValue.textContent = state.formality;
        
        // Update meta display
        els.metaFormality.textContent = `${state.formality} / 10 · ${FORMALITY_STYLES[state.formality]?.label || ''}`;
    });

    // Length buttons
    els.lengthButtons.addEventListener('click', (e) => {
        const btn = e.target.closest('.length-btn');
        if (!btn) return;

        $$('.length-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.length = btn.dataset.length;

        // Show/hide word count input
        if (state.length === 'wordcount') {
            els.wordcountWrapper.style.display = 'flex';
        } else {
            els.wordcountWrapper.style.display = 'none';
        }

        btn.style.transform = 'scale(0.95)';
        setTimeout(() => btn.style.transform = '', 150);
    });

    // Format selector — update tips
    els.formatSelect.addEventListener('change', () => {
        updateTips();
        els.metaFormat.textContent = FORMAT_TEMPLATES[els.formatSelect.value]?.name || '';
    });

    function updateTips() {
        const format = els.formatSelect.value;
        const tips = FORMAT_TEMPLATES[format]?.tips || [];
        els.tipsList.innerHTML = tips.map(tip => `<li>${tip}</li>`).join('');
    }
    updateTips(); // Initial

    // Generate Button
    els.generateBtn.addEventListener('click', async () => {
        if (state.isGenerating) return;

        const topic = els.topicInput.value.trim();
        if (!topic) {
            els.topicInput.focus();
            els.topicInput.style.borderColor = 'var(--error)';
            els.topicInput.style.boxShadow = '0 0 0 3px rgba(248,113,113,0.2)';
            showToast('⚠️ Please enter a topic or paste your notes first!');
            setTimeout(() => {
                els.topicInput.style.borderColor = '';
                els.topicInput.style.boxShadow = '';
            }, 2000);
            return;
        }

        state.isGenerating = true;
        els.generateBtn.classList.add('loading');

        // Show editor, hide empty state
        els.outputPanel.classList.add('has-content');
        els.editorEmptyState.classList.add('hidden');

        try {
            const format = els.formatSelect.value;
            const wordTarget = parseInt(els.wordcountInput.value) || 500;

            let scriptHTML = '';
            try {
                scriptHTML = await generateScriptWithAI(
                    topic,
                    format,
                    state.tone,
                    state.formality,
                    state.length,
                    wordTarget
                );
            } catch (error) {
                console.error(error);
                const errLower = error.message.toLowerCase();
                if (errLower.includes('503') || errLower.includes('overloaded') || errLower.includes('high demand') || errLower.includes('exceeded')) {
                    showToast(`⏳ API is overloaded, please try again later.`);
                    scriptHTML = `<p><strong>API is overloaded!</strong> Please try again later.</p>`;
                } else {
                    showToast(`❌ API Error: ${error.message}`);
                    scriptHTML = `<p><strong>Generation failed!</strong> ${error.message}</p>`;
                }
            }

            // Type it out with animation
            await typewriterEffect(scriptHTML, els.scriptEditor);

            // Show action bar
            els.actionBar.classList.add('visible');

            // Analyze
            analyzeScript();

            // Scroll to output
            els.outputPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } finally {
            state.isGenerating = false;
            els.generateBtn.classList.remove('loading');
        }
    });

    // "Make it Punchier" Button
    els.punchierBtn.addEventListener('click', async () => {
        const content = els.scriptEditor.innerHTML;
        if (!content.trim() || content === els.scriptEditor.getAttribute('data-placeholder')) {
            showToast('⚠️ Generate a script first!');
            return;
        }

        els.punchierBtn.disabled = true;
        els.punchierBtn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>Punching it up…</span>
        `;

        await sleep(600);

        try {
            const punchierHTML = await makePunchier(content);
            els.scriptEditor.innerHTML = punchierHTML;
            analyzeScript();
            showToast('⚡ Script punched up! More engaging now.');
        } catch (error) {
            console.error(error);
            showToast('❌ Failed to rewrite script.');
        } finally {
            els.punchierBtn.disabled = false;
            els.punchierBtn.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                <span>Make it Punchier</span>
            `;
        }
    });

    // Copy to clipboard
    els.copyBtn.addEventListener('click', copyToClipboard);

    // Export PDF
    els.exportPdfBtn.addEventListener('click', exportPDF);

    // Export DOCX
    els.exportDocxBtn.addEventListener('click', exportDOCX);

    // Editor toolbar
    els.editorToolbar.addEventListener('click', (e) => {
        const btn = e.target.closest('.toolbar-btn');
        if (!btn) return;

        const cmd = btn.dataset.cmd;
        const value = btn.dataset.value || null;

        if (cmd) {
            document.execCommand(cmd, false, value);
            els.scriptEditor.focus();
        }
    });

    // Live metadata update on editor changes
    els.scriptEditor.addEventListener('input', () => {
        analyzeScript();
    });

    // Keyboard shortcut — Ctrl+Enter to generate
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            els.generateBtn.click();
        }
    });

    // Smooth scroll for hero CTA
    const heroBtn = $('#get-started-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const workspace = $('#workspace');
            if (workspace) {
                workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    // Header scroll effect
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const header = $('#main-header');
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            header.style.borderBottomColor = 'rgba(139,92,246,0.15)';
        } else {
            header.style.borderBottomColor = '';
        }
        
        lastScrollY = scrollY;
    }, { passive: true });

    // Initialize metadata
    els.metaFormat.textContent = FORMAT_TEMPLATES[els.formatSelect.value]?.name || '';
    els.metaFormality.textContent = `${state.formality} / 10 · ${FORMALITY_STYLES[state.formality]?.label || ''}`;

    // Modal Handlers
    const settingsModal = $('#settings-modal');
    $('#settings-toggle').addEventListener('click', () => settingsModal.classList.add('active'));
    $('#close-modal').addEventListener('click', () => settingsModal.classList.remove('active'));
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) settingsModal.classList.remove('active');
    });

    const apiKeyInput = $('#api-key');
    const apiProviderSelect = $('#api-provider');
    
    // Load saved settings
    apiKeyInput.value = localStorage.getItem('vs_api_key') || '';
    apiProviderSelect.value = localStorage.getItem('vs_api_provider') || 'gemini';

    $('#save-settings-btn').addEventListener('click', () => {
        localStorage.setItem('vs_api_key', apiKeyInput.value.trim());
        localStorage.setItem('vs_api_provider', apiProviderSelect.value);
        settingsModal.classList.remove('active');
        showToast('✅ API Settings saved!');
    });

    // Theme Toggle Logic
    const themeToggleBtn = $('#theme-toggle');
    const moonIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    const sunIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('vs_theme');
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light-mode');
        themeToggleBtn.innerHTML = moonIcon;
    }

    themeToggleBtn.addEventListener('click', () => {
        const isLight = document.documentElement.classList.toggle('light-mode');
        localStorage.setItem('vs_theme', isLight ? 'light' : 'dark');
        themeToggleBtn.innerHTML = isLight ? moonIcon : sunIcon;
    });

    console.log('✦ VantageScript initialized');
})();
