package com.TE_SpringBoot.MediMarketTE.service.Email;

import com.TE_SpringBoot.MediMarketTE.controller.mail.OrderQuery;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.time.Year;
import java.util.List;
import java.util.Locale;


@Service
@RequiredArgsConstructor
public class InvoiceMailService {

    private final JavaMailSender mailSender;

    public void sendInvoiceHtml(OrderQuery.OrderDetailView view, String orderUrl) {
        try {
            MimeMessage mime = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(
                    mime, MimeMessageHelper.MULTIPART_MODE_MIXED_RELATED, StandardCharsets.UTF_8.name());

            helper.setTo(view.customerEmail());
            helper.setSubject("Votre facture - Commande #" + view.id());

            String html = buildHtml(view, orderUrl);
            helper.setText(html, true);

            mailSender.send(mime);
        } catch (MessagingException e) {
            throw new RuntimeException("Échec d’envoi de l’e‑mail facture", e);
        }
    }

    private String buildHtml(OrderQuery.OrderDetailView v, String url) {
        // bouton "Voir ma commande"
        String button = (url == null || url.isBlank()) ? "" :
                """
                <tr>
                  <td align="center" style="padding:24px 0 8px 0;">
                    <a href="%s"
                       style="display:inline-block;padding:12px 22px;border-radius:10px;
                              background:#0ea5e9;color:#ffffff;font-weight:700;
                              text-decoration:none;font-family:Inter,Arial,Helvetica,sans-serif">
                      Voir ma commande
                    </a>
                  </td>
                </tr>
                """.formatted(url);

        // lignes produits
        StringBuilder rows = new StringBuilder();
        v.items().forEach(it -> rows.append("""
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;">
          <div style="font:600 14px Inter,Arial,Helvetica,sans-serif;color:#0f172a;">%s</div>
          <div style="font:12px Inter,Arial,Helvetica,sans-serif;color:#64748b;">Quantité : %d</div>
        </td>
        <td align="right" style="padding:10px 12px;border-bottom:1px solid #e5e7eb;
                                 font:600 14px Inter,Arial,Helvetica,sans-serif;color:#0f172a;">
          %.2f DH
          <div style="font:12px Inter,Arial,Helvetica,sans-serif;color:#94a3b8;">(%.2f DH / unité)</div>
        </td>
      </tr>
    """.formatted(escape(it.productName()), it.quantity(), it.lineTotal(), it.unitPrice())));

        // HTML complet
        return """
    <!doctype html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <meta http-equiv="x-ua-compatible" content="ie=edge">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Facture #%d</title>
      <style>
        @media (prefers-color-scheme: dark) {
          .card { background:#101418 !important; color:#e5e7eb !important; }
          .muted { color:#9ca3af !important; }
        }
      </style>
    </head>
    <body style="margin:0;background:#f6f7fb;padding:0;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%%" style="background:#f6f7fb;padding:24px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="640" class="card"
                   style="width:640px;max-width:100%%;background:#ffffff;border-radius:14px;box-shadow:0 6px 24px rgba(2,6,23,.08);overflow:hidden;">

              <!-- Header -->
              <tr>
                <td style="padding:22px 26px;background:linear-gradient(135deg,#14b8a6,#0ea5e9);color:#fff;">
                  <table width="100%%">
                    <tr>
                      <td style="font:700 18px/1 Inter,Arial,Helvetica,sans-serif;">MediTimo</td>
                      <td align="right">
                        <span style="font:700 12px/1 Inter,Arial,Helvetica,sans-serif;background:#fff;color:#0ea5e9;padding:6px 10px;border-radius:999px;">
                          Commande #%d
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Intro -->
              <tr>
                <td style="padding:28px 26px 10px 26px;font:400 15px/1.6 Inter,Arial,Helvetica,sans-serif;color:#0f172a;">
                  <p style="margin:0 0 12px 0;">Bonjour <strong>%s</strong>,</p>
                  <p style="margin:0 0 16px 0;">Merci pour votre achat sur <strong>MediTimo</strong>.
                     Voici le récapitulatif de votre commande.</p>
                </td>
              </tr>

              <!-- Récap montant -->
              <tr>
                <td style="padding:0 26px 8px 26px;">
                  <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0"
                         style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
                    <tr>
                      <td style="padding:16px 18px;">
                        <table width="100%%" style="font:500 14px Inter,Arial,Helvetica,sans-serif;color:#0f172a;">
                          <tr>
                            <td class="muted" style="color:#64748b;padding:6px 0;">Sous‑total</td>
                            <td align="right" style="padding:6px 0;">
                              <span style="background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;padding:6px 10px;border-radius:10px;font-weight:700;">
                                %.2f DH
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td class="muted" style="color:#64748b;padding:6px 0;">Frais Livraison</td>
                            <td align="right" style="padding:6px 0;">
                              <span style="background:#fef9c3;color:#854d0e;border:1px solid #fde68a;padding:6px 10px;border-radius:10px;font-weight:700;">
                                %.2f DH
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td class="muted" style="color:#111827;padding:10px 0;font-weight:700;border-top:1px dashed #e5e7eb;">Total TTC</td>
                            <td align="right" style="padding:10px 0;border-top:1px dashed #e5e7eb;">
                              <span style="background:#dcfce7;color:#166534;border:1px solid #86efac;padding:8px 12px;border-radius:10px;font-weight:800;">
                                %.2f DH
                              </span>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                    %s
                    <tr><td style="height:12px;"></td></tr>
                  </table>
                </td>
              </tr>

              <!-- Produits commandés -->
              <tr>
                <td style="padding:8px 26px 20px 26px;">
                  <table role="presentation" width="100%%" cellspacing="0" cellpadding="0" border="0"
                         style="background:#ffffff;border:1px solid #e5e7eb;border-radius:12px;">
                    <tr>
                      <td colspan="2" style="padding:14px 16px;font:700 15px Inter,Arial,Helvetica,sans-serif;color:#0f172a;background:#f8fafc;border-bottom:1px solid #e5e7eb;">
                        Produits commandés
                      </td>
                    </tr>
                    %s
                  </table>
                </td>
              </tr>

              <!-- Aide -->
              <tr>
                <td style="padding:8px 26px 22px 26px;font:400 13px/1.6 Inter,Arial,Helvetica,sans-serif;color:#334155;">
                  Vous pouvez retrouver la facture complète dans
                  <em>Mon compte &gt; Mes commandes</em>.
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td align="center" style="padding:16px;background:#f1f5f9;font:500 12px Inter,Arial,Helvetica,sans-serif;color:#64748b;">
                  © %d MediTimo • Tous droits réservés
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """.formatted(
                v.id(), v.id(), escape(v.customerName()),
                v.sousTotal(), v.livraison(), v.totalTtc(),
                button, rows, java.time.Year.now().getValue()
        );
    }

    private String escape(String s) {
        return s == null ? "" : s.replace("&","&amp;").replace("<","&lt;")
                .replace(">","&gt;").replace("\"","&quot;");
    }
}