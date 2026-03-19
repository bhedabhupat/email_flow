import os
from django.conf import settings
from langchain_community.vectorstores import Chroma
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_core.documents import Document

# ── LLM Provider Switch ──────────────────────────────────────────
def get_llm():
    if settings.LLM_PROVIDER == 'openai':
        from langchain_openai import ChatOpenAI, OpenAIEmbeddings
        llm = ChatOpenAI(
            model='gpt-3.5-turbo',
            api_key=settings.OPENAI_API_KEY,
            temperature=0.7
        )
        embeddings = OpenAIEmbeddings(api_key=settings.OPENAI_API_KEY)
    else:
        # Groq - Free & Fast
        from langchain_groq import ChatGroq
        from langchain_community.embeddings import HuggingFaceEmbeddings
        llm = ChatGroq(
            model='llama-3.3-70b-versatile',
            api_key=settings.GROQ_API_KEY,
            temperature=0.7
        )
        # Free local embeddings
        embeddings = HuggingFaceEmbeddings(
            model_name='sentence-transformers/all-MiniLM-L6-v2'
        )
    return llm, embeddings


# ── Vector Store ─────────────────────────────────────────────────
def get_vector_store(embeddings):
    return Chroma(
        collection_name='email_knowledge',
        embedding_function=embeddings,
        persist_directory=settings.CHROMA_DB_PATH
    )


# ── Ingest Documents into Vector Store ───────────────────────────
def ingest_documents(documents: list[dict]):
    """
    documents: [{'content': '...', 'metadata': {'type': 'template', ...}}]
    """
    _, embeddings = get_llm()
    vector_store = get_vector_store(embeddings)

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )

    docs = []
    for doc in documents:
        chunks = splitter.split_text(doc['content'])
        for chunk in chunks:
            docs.append(Document(
                page_content=chunk,
                metadata=doc.get('metadata', {})
            ))

    vector_store.add_documents(docs)
    return len(docs)


# ── RAG Query ─────────────────────────────────────────────────────
def rag_query(user_prompt: str, task: str = 'generate_email') -> dict:
    """
    task options:
      - generate_email     → full email body
      - suggest_subject    → subject line suggestions
      - personalize_email  → personalized version
      - recommend_template → best template match
    """
    llm, embeddings = get_llm()
    vector_store = get_vector_store(embeddings)

    # 1. Retrieve relevant context
    retriever = vector_store.as_retriever(
        search_kwargs={'k': 4}
    )
    relevant_docs = retriever.invoke(user_prompt)
    context = "\n\n---\n\n".join([d.page_content for d in relevant_docs])

    # 2. Build task-specific prompt
    prompts = {
        'generate_email': f"""You are an expert email copywriter.
Using the context below from past successful emails and templates,
write a professional email based on the user's request.

CONTEXT FROM KNOWLEDGE BASE:
{context}

USER REQUEST:
{user_prompt}

Write a complete, engaging email body. Be professional and concise.""",

        'suggest_subject': f"""You are an email marketing expert.
Based on the context and email content provided, suggest 5 compelling
subject lines that maximize open rates.

CONTEXT:
{context}

EMAIL CONTENT / TOPIC:
{user_prompt}

Provide exactly 5 subject line options, numbered 1-5.""",

        'personalize_email': f"""You are a personalization specialist.
Using the client context below, personalize this email template
to feel specifically crafted for this recipient.

CLIENT CONTEXT:
{context}

EMAIL TO PERSONALIZE:
{user_prompt}

Return the personalized email with [RECIPIENT_NAME] placeholder.""",

        'recommend_template': f"""You are an email strategist.
Based on the campaign goal described, recommend and adapt the
most suitable email template from the context.

AVAILABLE TEMPLATES CONTEXT:
{context}

CAMPAIGN GOAL:
{user_prompt}

Recommend the best approach and provide the adapted template."""
    }

    prompt = prompts.get(task, prompts['generate_email'])

    # 3. Generate response
    response = llm.invoke(prompt)

    return {
        'result': response.content,
        'sources_used': len(relevant_docs),
        'context_preview': context[:300] + '...' if len(context) > 300 else context
    }


def generate_campaign_prompt(prompt_text):
    llm, _ = get_llm()
    system_prompt = """You are an expert marketing copywriter.
Write a highly engaging email campaign based on the user's prompt.
You MUST include dynamic placeholders `{{name}}` natively in the text for personalization.
You MUST format your output as a strict JSON object with TWO keys exactly:
- "subject" (a short, catchy subject line)
- "content" (the HTML body of the email, beautifully formatted with inline CSS styles suitable for TipTap, completely void of markdown ticks, just raw HTML).
CRITICAL: Reply ONLY with the raw JSON object string. Do not include introductory text."""

    from langchain_core.messages import SystemMessage, HumanMessage
    response = llm.invoke([
        SystemMessage(content=system_prompt),
        HumanMessage(content=prompt_text)
    ])

    import json
    try:
        # Strip potential markdown fences
        raw_text = response.content.replace('```json', '').replace('```', '').strip()
        data = json.loads(raw_text)
        return {"subject": data.get("subject", ""), "content": data.get("content", "")}
    except Exception as e:
        print(f"Failed to parse Groq JSON: {e}")
        return {"subject": "AI Generated Campaign", "content": f"<p>{response.content}</p>"}
