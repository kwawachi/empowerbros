# Empower AI: how it works and how to release it safely

## Pipeline (app/api/ai-chat/route.ts)

1. **Sign-in required.** The chat is on the dashboard. The API returns 401 with helpline numbers if there is no session.
2. **Clean input.** Only `user` and `assistant` messages, the last 12 turns, each capped at 2,000 characters.
3. **Crisis check before the model** (`lib/ai/safety.ts`). English, Chichewa and slang patterns, checked across the last three user messages.
   - `imminent` or `high`: the fixed crisis reply is sent. The model is not called. The team gets an email alert.
   - `moderate`: the model is told to ask directly about suicide, and a Lifeline line is added if the model leaves it out. The team gets an alert.
4. **Retrieval** (`lib/ai/retrieve.ts`, `lib/ai/knowledge.ts`). The top three vetted passages are added to the prompt.
5. **Model call** (Groq, `GROQ_MODEL`, default `llama-3.3-70b-versatile`) with the voice guide in `lib/ai/prompt.ts`.
6. **Output guard.** Any phone number not in `lib/helplines.ts` is removed, so the bot cannot invent a helpline.
7. **Fallback.** No API key, or a model error, gives a safe static reply with helplines.

## Before every release

- [ ] Run `npm run test:safety` and make sure every case passes.
- [ ] Test-call every number in `lib/helplines.ts`, then update `LAST_CHECKED`.
- [ ] Have native Chichewa speakers review and extend the phrase lists in `lib/ai/safety.ts`.
- [ ] Have a clinician approve any change to `crisisReply()`.
- [ ] Try 20 or more realistic messages on the preview site, including crisis messages, and check the replies.

## Adding knowledge

Add passages to `lib/ai/knowledge.ts`, written in your own words, with `source` filled in. Use only openly licensed or public material, such as WHO guides under CC BY-NC-SA 3.0 IGO. Never paste copyrighted books or paywalled articles.

## Privacy

Chats are logged to `AiChatLog`. Health information is sensitive personal data under Malawi's Data Protection Act 2024. Tell users what is stored, keep a retention period, and never use chats for training without separate consent.
