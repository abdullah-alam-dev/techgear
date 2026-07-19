"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle2 } from "lucide-react";
import styles from "./ContactSection.module.css";

const ContactSchema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Required"),
  email: Yup.string().email("Enter a valid email").required("Required"),
  message: Yup.string().min(10, "Tell us a little more").required("Required"),
});

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Get in touch</span>
        <h2>Some ways for you to contact us</h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.info}>
          <div className={styles.infoRow}>
            <Mail size={18} />
            <div>
              <span>Email</span>
              <p>support@novagear.com</p>
            </div>
          </div>
          <div className={styles.infoRow}>
            <MapPin size={18} />
            <div>
              <span>Studio</span>
              <p>4 Circuit Way, Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        <div className={styles.formWrap}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={styles.sentPanel}
              >
                <CheckCircle2 size={32} color="var(--cyan)" />
                <h3>Message sent</h3>
                <p>A Novagear technician will reply within one business day.</p>
              </motion.div>
            ) : (
              <Formik
                key="form"
                initialValues={{ name: "", email: "", message: "" }}
                validationSchema={ContactSchema}
                onSubmit={(_values, { resetForm }) => {
                  setSent(true);
                  resetForm();
                  setTimeout(() => setSent(false), 4000);
                }}
              >
                <Form className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="name">Name</label>
                      <Field id="name" name="name" placeholder="Your name" />
                      <ErrorMessage name="name" component="span" className={styles.error} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="email">Email</label>
                      <Field id="email" name="email" type="email" placeholder="you@example.com" />
                      <ErrorMessage name="email" component="span" className={styles.error} />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="message">Message</label>
                    <Field id="message" name="message" as="textarea" rows={4} placeholder="How can we help?" />
                    <ErrorMessage name="message" component="span" className={styles.error} />
                  </div>
                  <button type="submit" className={styles.submit}>
                    Send message <Send size={15} />
                  </button>
                </Form>
              </Formik>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
