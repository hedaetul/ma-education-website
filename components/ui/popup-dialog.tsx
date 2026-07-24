"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { ChangeEvent, FormEvent, useEffect, useState } from "react";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type PopupStatus = "idle" | "mail_sent" | "mail_failed";

export function PopupDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<PopupStatus>("idle");
  const [message, setMessage] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    // Check if user has seen the popup before
    const hasSeenPopup = localStorage.getItem("hasSeenPopup");

    if (!hasSeenPopup) {
      // Show popup after 3 seconds for first-time visitors
      const timer = setTimeout(() => {
        setIsOpen(true);
        // Mark that user has seen the popup
        localStorage.setItem("hasSeenPopup", "true");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (status === "mail_sent") {
      const timer = setTimeout(() => {
        setIsOpen(false);
        setStatus("idle");
        setMessage("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  const handleChange =
    (field: keyof typeof formValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormValues((prev) => ({ ...prev, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          message: formValues.message,
          subject: "Free Session Booking",
          service: "Free Session",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error || "Failed to send message. Please try again.",
        );
      }

      setStatus("mail_sent");
      setMessage(
        data?.message ||
          "Thank you! Your message has been sent successfully. We'll get back to you soon.",
      );
      setFormValues({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      setStatus("mail_failed");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again later.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-[500px] border-0 p-0 shadow-2xl">
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 z-10 rounded-full p-1.5 text-gray-500 transition-colors hover:bg-gray-100 focus:outline-none"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-hidden rounded-2xl">
          {/* Red header section */}
          <div className="bg-[#ED1B24] px-8 py-6 text-white">
            <h2 className="text-2xl font-bold">
              Book a Free Session with Our Expert Counselors
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 bg-white px-8 py-6"
          >
            {/* Success Message */}
            {status === "mail_sent" && (
              <div className="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-800">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{message}</p>
              </div>
            )}

            {/* Error Message */}
            {status === "mail_failed" && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-red-800">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p className="text-sm">{message}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <Input
                  type="text"
                  name="your-name"
                  placeholder="Your Full name"
                  value={formValues.name}
                  onChange={handleChange("name")}
                  disabled={isSubmitting}
                  className="border-0 border-b border-gray-200 px-0 focus-visible:border-[#ED1B24] focus-visible:ring-0"
                />
              </div>
              <div>
                <Input
                  type="email"
                  name="your-email"
                  placeholder="Your Email"
                  value={formValues.email}
                  onChange={handleChange("email")}
                  disabled={isSubmitting}
                  className="border-0 border-b border-gray-200 px-0 focus-visible:border-[#ED1B24] focus-visible:ring-0"
                />
              </div>
              <div>
                <Input
                  type="tel"
                  name="your-phone"
                  placeholder="Your Phone Number"
                  value={formValues.phone}
                  onChange={handleChange("phone")}
                  disabled={isSubmitting}
                  className="border-0 border-b border-gray-200 px-0 focus-visible:border-[#ED1B24] focus-visible:ring-0"
                />
              </div>
              <div>
                <Textarea
                  name="your-message"
                  placeholder="Your Message"
                  value={formValues.message}
                  onChange={handleChange("message")}
                  disabled={isSubmitting}
                  className="min-h-[100px] resize-none border-0 border-b border-gray-200 px-0 focus-visible:border-[#ED1B24] focus-visible:ring-0"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 w-fit rounded-full bg-[#ED1B24] px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-[#ED1B24]/90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Contact Us"}
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
