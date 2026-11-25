"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { z } from "zod";
import { engineeringServices, engineeringServicesDescription, platforms, products, productsDescription, solutions } from "@/data/catalog";
import { leadIdentitySchema } from "@/lib/lead-schema";

type ChatMessage = { id: string; role: "assistant" | "visitor"; text: string };
type ChatView = "categories" | "detail" | "services" | "service" | "products" | "product";
type Conversation = {
  started: boolean;
  view: ChatView;
  messages: ChatMessage[];
  categoryId?: string;
  serviceId?: string;
  productName?: string;
};
type LeadIdentity = z.output<typeof leadIdentitySchema>;
type ChatCategory = {
  id: string;
  name: string;
  description: string;
  href: string;
  details: string[];
  kind: "solution" | "platform" | "engineering" | "products";
};

const categories: ChatCategory[] = [
  ...solutions.map((solution) => ({
    id: solution.slug,
    name: solution.name,
    description: solution.description,
    href: `/solutions/${solution.slug}`,
    details: solution.capabilities,
    kind: "solution" as const,
  })),
  ...platforms.map((platform) => ({
    id: platform.slug,
    name: platform.name,
    description: platform.description,
    href: `/platforms/${platform.slug}`,
    details: platform.capabilities,
    kind: "platform" as const,
  })),
  {
    id: "engineering-services",
    name: "Engineering services",
    description: engineeringServicesDescription,
    href: "/engineering-services",
    details: [],
    kind: "engineering" as const,
  },
  {
    id: "products",
    name: "Products",
    description: productsDescription,
    href: "/products",
    details: [],
    kind: "products" as const,
  },
];

const viewSchema = z.enum(["categories", "detail", "services", "service", "products", "product"]);
const conversationSchema = z.object({
  started: z.boolean(),
  view: viewSchema,
  messages: z.array(z.object({
    id: z.string().max(80),
    role: z.enum(["assistant", "visitor"]),
    text: z.string().max(500),
  })).max(30),
  categoryId: z.string().max(80).optional(),
  serviceId: z.string().max(80).optional(),
  productName: z.string().max(120).optional(),
});

const initialConversation: Conversation = { started: false, view: "categories", messages: [] };
const conversationStorageKey = "ruvexon.sales-chat.v1";
const prefillStorageKey = "ruvexon.chatbot-prefill.v1";

function readConversation(): Conversation {
  try {
    const raw = window.localStorage.getItem(conversationStorageKey);
    if (!raw) return initialConversation;
    const result = conversationSchema.safeParse(JSON.parse(raw));
    if (!result.success) return initialConversation;
    const categoryExists = !result.data.categoryId || categories.some(({ id }) => id === result.data.categoryId);
    const serviceExists = !result.data.serviceId || engineeringServices.some(({ id }) => id === result.data.serviceId);
    const productExists = !result.data.productName || products.some(({ name }) => name === result.data.productName);
    if (!categoryExists || !serviceExists || !productExists) return initialConversation;
    return result.data;
  } catch {
    return initialConversation;
  }
}

function addMessage(conversation: Conversation, role: ChatMessage["role"], text: string): ChatMessage[] {
  return [...conversation.messages, { id: `${Date.now()}-${Math.random()}`, role, text }].slice(-30);
}

export default function SalesChatbot() {
  const [open, setOpen] = useState(false);
  const [conversation, setConversation] = useState<Conversation>(initialConversation);
  const [lead, setLead] = useState<LeadIdentity | null>(null);
  const [leadError, setLeadError] = useState("");
  const [storageNotice, setStorageNotice] = useState("");
  const [isReady, setIsReady] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setConversation(readConversation());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    try {
      window.localStorage.setItem(conversationStorageKey, JSON.stringify(conversation));
      setStorageNotice("");
    } catch {
      setStorageNotice("Conversation history cannot be saved in this browser.");
    }
  }, [conversation, isReady]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector<HTMLElement>("input, button:not(.sales-chat-close), a")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "end" });
  }, [conversation.messages, open, reduceMotion]);

  function startConversation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = leadIdentitySchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setLeadError("Check your name, phone number and email address.");
      return;
    }
    setLead(parsed.data);
    setLeadError("");
    if (!conversation.started) {
      setConversation((current) => ({
        ...current,
        started: true,
        view: "categories",
        messages: addMessage(
          { ...current, messages: addMessage(current, "visitor", "I'd like to explore RUVEXON's solutions.") },
          "assistant",
          "Welcome. Choose an area to explore, or tell us what you would like to discuss.",
        ),
      }));
    }
  }

  function chooseCategory(category: ChatCategory) {
    setConversation((current) => ({
      ...current,
      view: category.kind === "engineering" ? "services" : category.kind === "products" ? "products" : "detail",
      categoryId: category.id,
      serviceId: undefined,
      productName: undefined,
      messages: addMessage(current, "visitor", category.name),
    }));
  }

  function chooseService(service: (typeof engineeringServices)[number]) {
    setConversation((current) => ({
      ...current,
      view: "service",
      serviceId: service.id,
      messages: addMessage(current, "visitor", service.name),
    }));
  }

  function chooseProduct(product: (typeof products)[number]) {
    setConversation((current) => ({
      ...current,
      view: "product",
      productName: product.name,
      messages: addMessage(current, "visitor", product.name),
    }));
  }

  function returnToCategories() {
    setConversation((current) => ({
      ...current,
      view: "categories",
      categoryId: undefined,
      serviceId: undefined,
      productName: undefined,
    }));
  }

  function openEnquiry(category: ChatCategory, productOrService = "") {
    if (!lead) {
      setLeadError("Please share your contact details before continuing.");
      return;
    }
    const message = productOrService
      ? `I would like to discuss ${productOrService} in relation to ${category.name}.`
      : `I would like to discuss ${category.name}.`;
    const prefill = {
      ...lead,
      interest: category.name,
      product: productOrService,
      message,
    };

    try {
      window.sessionStorage.setItem(prefillStorageKey, JSON.stringify(prefill));
      window.location.assign("/contact?source=chatbot#enquiry-form");
    } catch {
      setLeadError("This browser could not prepare the contact form. Please try again or use the contact page.");
    }
  }

  const selectedCategory = categories.find(({ id }) => id === conversation.categoryId);
  const selectedService = engineeringServices.find(({ id }) => id === conversation.serviceId);
  const selectedProduct = products.find(({ name }) => name === conversation.productName);
  const selectedDetailItem = selectedService?.name ?? selectedProduct?.name ?? "";
  const toggleLabel = open ? "Close RUVEXON sales chat" : "Open RUVEXON sales chat";
  const panelMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : { initial: { opacity: 0, y: 18, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 12, scale: 0.98 } };

  return <div className={`sales-chatbot${pathname === "/contact" ? " sales-chatbot-contact" : ""}`}>
    <AnimatePresence>
      {open && <motion.section
        {...panelMotion}
        transition={{ duration: reduceMotion ? 0.12 : 0.22, ease: "easeOut" }}
        ref={panelRef}
        id="sales-chat-panel"
        className="sales-chat-panel"
        role="dialog"
        aria-label="RUVEXON sales assistant"
        tabIndex={-1}
      >
        <header className="sales-chat-header">
          <span className="sales-chat-mark"><Bot size={19} aria-hidden="true" /></span>
          <div><strong>RUVEXON assistant</strong><span>Solutions &amp; engineering</span></div>
          <button type="button" className="sales-chat-close" onClick={() => { setOpen(false); toggleRef.current?.focus(); }} aria-label="Close chat"><X size={19} /></button>
        </header>

        <div className="sales-chat-body">
          {!isReady ? <p className="sales-chat-loading" role="status">Loading conversation…</p> : !lead ? <form className="sales-chat-lead-form" onSubmit={startConversation}>
            <span className="eyebrow">START A CONVERSATION</span>
            <h2>First, how can we reach you?</h2>
            <p>Share your details to explore RUVEXON&apos;s solutions and services.</p>
            <label>Full name<input name="name" autoComplete="name" minLength={2} maxLength={100} required /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" minLength={7} maxLength={24} pattern="\+?[0-9][0-9\s\(\)\.\-]*" required /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
            <p className="sales-chat-privacy">Your details stay in this tab until you send an enquiry. They are only sent to RUVEXON when you submit the contact form.</p>
            {leadError && <p className="sales-chat-error" role="alert">{leadError}</p>}
            <button type="submit" className="button button-primary">Explore solutions <ArrowRight size={15} /></button>
          </form> : <div className="sales-chat-conversation">
            <div className="sales-chat-messages" aria-live="polite" aria-relevant="additions text">
              {!conversation.started && <p className="sales-chat-empty">Your conversation will begin here.</p>}
              {conversation.messages.map((message) => <p key={message.id} className={`sales-chat-message sales-chat-message-${message.role}`}>{message.text}</p>)}
              <div ref={messageEndRef} />
            </div>
            {storageNotice && <p className="sales-chat-storage-note" role="status">{storageNotice}</p>}

            {conversation.view === "categories" && <div className="sales-chat-options" aria-label="Explore RUVEXON areas">
              <p className="sales-chat-prompt">What would you like to explore?</p>
              {categories.map((category) => <button key={category.id} type="button" onClick={() => chooseCategory(category)}>{category.name}<ArrowRight size={14} /></button>)}
            </div>}

            {selectedCategory && conversation.view === "detail" && <div className="sales-chat-detail">
              <p>{selectedCategory.description}</p>
              <span className="sales-chat-subheading">{selectedCategory.kind === "platform" ? "Website-listed capabilities" : "Explore capability areas"}</span>
              <ul>{selectedCategory.details.slice(0, 5).map((detail) => <li key={detail}>{detail}</li>)}</ul>
              <Link className="sales-chat-page-link" href={selectedCategory.href}>View {selectedCategory.name}<ArrowUpRight size={14} /></Link>
              <button type="button" className="button button-primary" onClick={() => openEnquiry(selectedCategory)}>Discuss this area <ArrowRight size={15} /></button>
            </div>}

            {selectedCategory?.kind === "engineering" && conversation.view === "services" && <div className="sales-chat-options">
              <p className="sales-chat-prompt">{selectedCategory.description}</p>
              {engineeringServices.map((service) => <button key={service.id} type="button" onClick={() => chooseService(service)}>{service.name}<ArrowRight size={14} /></button>)}
              <Link className="sales-chat-page-link" href={selectedCategory.href}>View engineering services<ArrowUpRight size={14} /></Link>
              <button type="button" className="button button-primary" onClick={() => openEnquiry(selectedCategory)}>Discuss engineering services <ArrowRight size={15} /></button>
            </div>}

            {selectedCategory?.kind === "engineering" && conversation.view === "service" && selectedService && <div className="sales-chat-detail">
              <h3>{selectedService.name}</h3>
              <p>{selectedService.description}</p>
              <span className="sales-chat-subheading">Website-listed service areas</span>
              <ul>{selectedService.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <Link className="sales-chat-page-link" href={`${selectedCategory.href}#${selectedService.id}`}>View service details<ArrowUpRight size={14} /></Link>
              <button type="button" className="button button-primary" onClick={() => openEnquiry(selectedCategory, selectedDetailItem)}>Discuss this service <ArrowRight size={15} /></button>
            </div>}

            {selectedCategory?.kind === "products" && conversation.view === "products" && <div className="sales-chat-options">
              <p className="sales-chat-prompt">These are illustrative product concepts; no specifications or performance claims are implied.</p>
              {products.map((product) => <button key={product.name} type="button" onClick={() => chooseProduct(product)}>{product.name}<ArrowRight size={14} /></button>)}
              <Link className="sales-chat-page-link" href={selectedCategory.href}>View product concepts<ArrowUpRight size={14} /></Link>
            </div>}

            {selectedCategory?.kind === "products" && conversation.view === "product" && selectedProduct && <div className="sales-chat-detail">
              <span className="sales-chat-subheading">{selectedProduct.category}</span>
              <h3>{selectedProduct.name}</h3>
              <p>{selectedProduct.description}</p>
              <p className="sales-chat-illustrative">Illustrative concept only. Availability, specifications and performance are not implied.</p>
              <Link className="sales-chat-page-link" href={selectedCategory.href}>View product concepts<ArrowUpRight size={14} /></Link>
              <button type="button" className="button button-primary" onClick={() => openEnquiry(selectedCategory, selectedProduct.name)}>Enquire about this concept <ArrowRight size={15} /></button>
            </div>}

            {conversation.view !== "categories" && <button type="button" className="sales-chat-back" onClick={returnToCategories}><ArrowLeft size={14} /> All areas</button>}
          </div>}
        </div>
      </motion.section>}
    </AnimatePresence>

    <button
      ref={toggleRef}
      type="button"
      className="sales-chat-toggle"
      aria-label={toggleLabel}
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-controls="sales-chat-panel"
      onClick={() => setOpen((current) => !current)}
    >
      {open ? <X size={21} aria-hidden="true" /> : <Bot size={25} aria-hidden="true" />}
    </button>
  </div>;
}
