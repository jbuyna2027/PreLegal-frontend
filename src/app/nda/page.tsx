"use client";

import { useState } from "react";
import styles from "./nda.module.css";
import type { NdaFormData } from "@/types";

const EMPTY: NdaFormData = {
  party1Name: "",
  party1Address: "",
  party2Name: "",
  party2Address: "",
  effectiveDate: "",
  governingState: "",
};

function fmtDate(iso: string): string {
  if (!iso) return "[Effective Date]";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function NdaPage() {
  const [form, setForm] = useState<NdaFormData>(EMPTY);

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  const p1 = form.party1Name || "[Party A Name]";
  const p1addr = form.party1Address || "[Party A Address]";
  const p2 = form.party2Name || "[Party B Name]";
  const p2addr = form.party2Address || "[Party B Address]";
  const date = fmtDate(form.effectiveDate);
  const state = form.governingState || "[State]";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Mutual NDA Creator</h1>
        <p>Fill in the details to generate a Mutual Non-Disclosure Agreement.</p>
      </header>

      <div className={styles.layout}>
        <aside className={styles.formPanel}>
          <h2>Agreement Details</h2>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <fieldset>
              <legend>Party A</legend>
              <label>
                Full Legal Name
                <input
                  name="party1Name"
                  value={form.party1Name}
                  onChange={onChange}
                  placeholder="Acme Inc."
                />
              </label>
              <label>
                Address
                <input
                  name="party1Address"
                  value={form.party1Address}
                  onChange={onChange}
                  placeholder="123 Main St, City, ST 00000"
                />
              </label>
            </fieldset>

            <fieldset>
              <legend>Party B</legend>
              <label>
                Full Legal Name
                <input
                  name="party2Name"
                  value={form.party2Name}
                  onChange={onChange}
                  placeholder="Beta Corp."
                />
              </label>
              <label>
                Address
                <input
                  name="party2Address"
                  value={form.party2Address}
                  onChange={onChange}
                  placeholder="456 Oak Ave, City, ST 00000"
                />
              </label>
            </fieldset>

            <fieldset>
              <legend>Terms</legend>
              <label>
                Effective Date
                <input
                  type="date"
                  name="effectiveDate"
                  value={form.effectiveDate}
                  onChange={onChange}
                />
              </label>
              <label>
                Governing State
                <input
                  name="governingState"
                  value={form.governingState}
                  onChange={onChange}
                  placeholder="California"
                />
              </label>
            </fieldset>
          </form>

          <button className={styles.printBtn} onClick={() => window.print()}>
            Download as PDF
          </button>
        </aside>

        <main className={styles.documentWrap}>
          <div className={styles.document}>
            <h1>Mutual Non-Disclosure Agreement</h1>

            <p>
              This Mutual Non-Disclosure Agreement (<strong>&ldquo;Agreement&rdquo;</strong>) is entered into as of{" "}
              <strong>{date}</strong> (<strong>&ldquo;Effective Date&rdquo;</strong>) by and between:
            </p>
            <p>
              <strong>{p1}</strong>, located at {p1addr} (<strong>&ldquo;Party A&rdquo;</strong>),
            </p>
            <p>and</p>
            <p>
              <strong>{p2}</strong>, located at {p2addr} (<strong>&ldquo;Party B&rdquo;</strong>).
            </p>
            <p>
              Party A and Party B are sometimes referred to individually as a &ldquo;Party&rdquo; and collectively as
              the &ldquo;Parties.&rdquo;
            </p>

            <h2>1. Purpose</h2>
            <p>
              The Parties wish to explore a potential business relationship and, in connection therewith, each Party may
              disclose to the other certain confidential technical and business information that the disclosing Party
              desires the receiving Party to treat as confidential.
            </p>

            <h2>2. Confidential Information</h2>
            <p>
              &ldquo;Confidential Information&rdquo; means any information disclosed by either Party to the other,
              whether directly or indirectly, in writing, orally, or by inspection of tangible objects, that is
              designated as &ldquo;Confidential,&rdquo; &ldquo;Proprietary,&rdquo; or some similar designation.
              Information communicated orally shall be considered Confidential Information if confirmed in writing
              within thirty (30) days of initial disclosure.
            </p>

            <h2>3. Obligations of the Receiving Party</h2>
            <p>Each Party agrees to:</p>
            <ol type="a">
              <li>hold the other Party&rsquo;s Confidential Information in strict confidence;</li>
              <li>
                not disclose such Confidential Information to any third parties without prior written consent of the
                disclosing Party; and
              </li>
              <li>
                not use any such Confidential Information for any purpose except to evaluate and engage in discussions
                concerning a potential business relationship between the Parties.
              </li>
            </ol>

            <h2>4. Exclusions from Confidential Information</h2>
            <p>
              The confidentiality obligations of this Agreement shall not apply to information that: (a) is or becomes
              generally available to the public other than through disclosure by the receiving Party; (b) was available
              to the receiving Party on a non-confidential basis prior to its disclosure hereunder; (c) becomes
              available to the receiving Party from a source other than the disclosing Party who is not itself bound by
              a confidentiality obligation; or (d) is independently developed by the receiving Party without reference
              to the Confidential Information.
            </p>

            <h2>5. Term</h2>
            <p>
              This Agreement shall remain in effect for two (2) years from the Effective Date, unless earlier
              terminated by either Party upon thirty (30) days&rsquo; written notice. Confidentiality obligations shall
              survive termination or expiration of this Agreement for three (3) additional years.
            </p>

            <h2>6. Governing Law</h2>
            <p>
              This Agreement shall be governed by and construed in accordance with the laws of the State of{" "}
              <strong>{state}</strong>, without regard to its conflict of law provisions. Any disputes arising
              hereunder shall be subject to the exclusive jurisdiction of the courts of the State of{" "}
              <strong>{state}</strong>.
            </p>

            <h2>7. Entire Agreement</h2>
            <p>
              This Agreement constitutes the entire agreement between the Parties with respect to its subject matter
              and supersedes all prior and contemporaneous agreements and understandings, whether written or oral. This
              Agreement may be modified only by a written instrument signed by authorized representatives of both
              Parties.
            </p>

            <p className={styles.witnessClause}>
              IN WITNESS WHEREOF, the Parties have executed this Mutual Non-Disclosure Agreement as of the Effective
              Date first written above.
            </p>

            <div className={styles.signatures}>
              <div className={styles.signatureBlock}>
                <p>
                  <strong>{p1}</strong>
                </p>
                <div className={styles.signatureLine} />
                <p>Signature</p>
                <div className={styles.signatureLine} />
                <p>Name (Print)</p>
                <div className={styles.signatureLine} />
                <p>Title</p>
                <div className={styles.signatureLine} />
                <p>Date</p>
              </div>
              <div className={styles.signatureBlock}>
                <p>
                  <strong>{p2}</strong>
                </p>
                <div className={styles.signatureLine} />
                <p>Signature</p>
                <div className={styles.signatureLine} />
                <p>Name (Print)</p>
                <div className={styles.signatureLine} />
                <p>Title</p>
                <div className={styles.signatureLine} />
                <p>Date</p>
              </div>
            </div>

            <p className={styles.disclaimer}>
              <em>
                This document is generated by PreLegal for informational purposes only and does not constitute legal
                advice. Consult a qualified attorney before executing any legal agreement.
              </em>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
