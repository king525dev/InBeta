# Building a Local RAG Pipeline in Under 30 Minutes

On my first real step toward building my own LLM, I decided to be realistic for once. Instead of training some massive model from scratch (and melting my laptop), I started by using a pre-existing LLM and improving its responses with a method called **RAG**.

It’s not glamorous.  
But it works.  
And more importantly, it works locally.

---

## What Even Is RAG?

You’ll often see Retrieval-Augmented Generation described in very corporate ways. The short version is this:

RAG lets a language model look things up before it answers you.

Instead of guessing purely from what it learned during training, the model is given extra context retrieved from your own documents. That context is injected into the prompt, which usually results in answers that are more accurate, less hallucinated, and actually useful.

Think of it as giving the model notes during an exam.  
It’s still answering the question — it’s just not relying on memory alone.

---

## Why This Matters

Without RAG, an LLM is stuck with whatever it learned months or years ago. Ask it about you, your project, or some random PDF on your laptop, and it’ll confidently make things up.

With RAG, you can say:

> “Here’s some context. Please don’t make up bs.”

And suddenly the model behaves.

---

## The Goal

In this article, we’ll build a **fully local RAG pipeline** that:

- Runs offline
- Uses a local LLM
- Stores document embeddings in a vector database
- Answers questions based on your own files

No cloud APIs.  
No accounts.  
No surprise invoices.

---

## The Stack (Simple and Boring — on Purpose)

We’re using:

- **Ollama** – to run the LLM and generate embeddings locally
- **FAISS** – for fast vector similarity search
- **Python** – because obviously
- **PDF documents** – because that’s what everyone has lying around

If you can install Python packages, you can build this.

---

## How the Pipeline Works (High Level)

Before touching code, here’s the mental model:

1. Load a document (PDF, text, markdown, etc.)
2. Split it into small chunks
3. Turn each chunk into a vector embedding
4. Store those vectors in FAISS
5. When you ask a question:
  - Embed the question
  - Find the most similar chunks
  - Pass them to the LLM as context
  - Generate an answer

That’s it. No magic.

---

## Install Requirements

```bash
pip install ollama faiss-cpu langchain-text-splitters pypdf
```

Pull the required models:

```bash
ollama pull nomic-embed-text
ollama pull llama3
```

At this point, you’re already halfway done.

---

## Step 1 — Load and Chunk Documents

LLMs don’t like giant walls of text.
We split documents into overlapping chunks so context isn’t lost.

```python
from pypdf import PdfReader
from langchain_text_splitters import RecursiveCharacterTextSplitter

def load_pdf(path):
    reader = PdfReader(path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() + "\n"
    return text

text = load_pdf("mydocs/example.pdf")

splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=100
)

chunks = splitter.split_text(text)
```

Each chunk becomes a small, searchable unit of meaning.

---

## Step 2 — Generate Embeddings Locally

This is where text becomes math.

```python
import ollama
import numpy as np

def embed(text):
    response = ollama.embeddings(
        model="nomic-embed-text",
        prompt=text
    )
    return np.array(response["embedding"], dtype="float32")

vectors = [embed(chunk) for chunk in chunks]
```

Every chunk now has a numeric fingerprint.

---

## Step 3 — Store Embeddings in FAISS

FAISS is fast, dumb, and extremely good at one thing:
finding nearby vectors.

```python
import faiss

dim = len(vectors[0])
index = faiss.IndexFlatL2(dim)
index.add(np.array(vectors))
```

We also keep the original text around:

```python
documents = chunks
```

---

## Step 4 — Retrieve Relevant Context

When a user asks a question, we embed it and search the index.

```python
def retrieve(query, k=3):
    q_vec = embed(query).reshape(1, -1)
    distances, indices = index.search(q_vec, k)
    return [documents[i] for i in indices[0]]
```

This is the “retrieval” part of RAG.

---

## Step 5 — Generate the Answer

Now we pass the retrieved context to the LLM.

```python
def generate_answer(context, question):
    prompt = f"""
You are a helpful assistant that answers using the provided context.

Context:
{context}

Question:
{question}

Answer:
"""
    response = ollama.chat(
        model="llama3",
        messages=[{"role": "user", "content": prompt}]
    )
    return response["message"]["content"]
```

Important detail:
**The model is told to rely on the context.**
This dramatically reduces nonsense.

---

## Step 6 — Tie It All Together

```python
def ask(question):
    retrieved_chunks = retrieve(question, k=3)
    context = "\n\n".join(retrieved_chunks)
    return generate_answer(context, question)

print(ask("What are the main conclusions of the document?"))
```

And just like that, you have a local RAG system.

---

## Why This Is Actually Useful

- You didn’t retrain a model
- You didn’t fine-tune anything
- You didn’t upload private data anywhere

Yet the model can now answer questions about your documents *as if it was trained on them*.

That’s the power of RAG.

---

## Final Thoughts

RAG doesn’t replace LLMs — it completes them.
It turns a generic model into something personal, contextual, and genuinely useful.

If you’re trying to build an AI agent, chatbot, or “smart” application without burning weeks on training, this is the path of least resistance.

And honestly?
For a system you can build in under 30 minutes, that’s a pretty good deal.