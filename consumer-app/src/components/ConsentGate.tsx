import { useAuthState, useMutation, useQuery } from "@/mock/dataClient";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollText } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";
import { api } from "@/generated/api";
import { useI18n } from "@/i18n";
import { Button } from "./ui/button";

/**
 * Blocking Terms/Privacy consent modal. Shows for every signed-in user who
 * hasn't accepted the current document version; acceptance is recorded with
 * version + timestamp + locale for compliance. Bumping TERMS_VERSION re-prompts
 * everyone. The /legal pages stay reachable so the documents can be read before
 * accepting.
 */
export function ConsentGate() {
  const { isAuthenticated } = useAuthState();
  const { t, locale } = useI18n();
  const location = useLocation();
  const status = useQuery(api.legal.status, isAuthenticated ? {} : "skip");
  const accept = useMutation(api.legal.accept);
  const [busy, setBusy] = useState(false);

  const visible =
    isAuthenticated &&
    status != null &&
    !status.accepted &&
    !location.pathname.startsWith("/legal");

  const agree = async () => {
    setBusy(true);
    try {
      await accept({ locale });
    } finally {
      setBusy(false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="absolute inset-0 z-[60] flex flex-col justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/55" aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("consent.title")}
            className="relative bg-white rounded-t-3xl p-6 pb-8 safe-bottom"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="h-12 w-12 rounded-2xl bg-primary-soft flex items-center justify-center mb-4">
              <ScrollText className="h-6 w-6 text-primary" />
            </div>
            <h2 className="text-xl font-extrabold">{t("consent.title")}</h2>
            <p className="text-sm text-muted-foreground mt-2 text-pretty">{t("consent.body")}</p>
            <div className="flex gap-4 mt-4">
              <Link
                to="/legal/terms"
                className="text-sm font-semibold text-primary underline press"
              >
                {t("auth.terms")}
              </Link>
              <Link
                to="/legal/privacy"
                className="text-sm font-semibold text-primary underline press"
              >
                {t("auth.privacy")}
              </Link>
            </div>
            <Button size="lg" className="w-full mt-6" onClick={agree} disabled={busy}>
              {t("consent.accept")}
            </Button>
            <p className="text-[11px] text-muted-foreground text-center mt-3">
              {t("consent.note")}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
