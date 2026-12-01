import type { Metadata } from "next";
import { ArrowDownRight, Compass, MessageSquareText } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Start a Conversation",
  description: "Start a conversation with RUVEXON about robotics, industrial automation, Industrial IoT and intelligent engineering.",
  alternates: { canonical: new URL("/contact", process.env.NEXT_PUBLIC_SITE_URL || "https://ruvexon.com").toString() },
};

export default function ContactPage() {
  return <main>
    <section className="contact-page-section" id="enquiry-form" aria-label="Contact enquiry form">
      <div className="container contact-layout">
        <div className="contact-intro">
          <span className="eyebrow">LET&apos;S TALK THROUGH IT</span>
          <h1>Every good system starts with a better question.</h1>
          <p>Share a few details about your project or challenge. The RUVEXON team will use them to follow up about your enquiry.</p>
          <div className="contact-prompt">
            <span><MessageSquareText size={20} /></span>
            <div><b>What are you trying to connect?</b><p>Machines, sensors, software, workflows—or all of the above.</p></div>
          </div>
          <div className="contact-prompt">
            <span><Compass size={20} /></span>
            <div><b>Where does the system need to work?</b><p>Operating context helps shape the right engineering approach.</p></div>
          </div>
          <div className="contact-note"><ArrowDownRight size={17} /> ENQUIRY DETAILS ARE SENT SECURELY</div>
        </div>
        <ContactForm />
      </div>
    </section>
  </main>;
}
