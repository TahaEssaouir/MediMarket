package com.TE_SpringBoot.MediMarketTE.service.Email;

import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;
    public void sendResetPasswordEmail(String to, String token) {
        String resetLink = "http://localhost:5174/reset-password?token=" + token;
        String subject = "Réinitialisation de votre mot de passe - MedTimo";
        // ✅ HTML contenu de l’e-mail AVEC le token

        String content = "<div style='font-family: Arial, sans-serif; padding: 20px;'>"
                + "<h2 style='color: teal;'>Réinitialisation de votre mot de passe</h2>"
                + "<p>Bonjour,</p>"
                + "<p>Vous avez demandé à réinitialiser votre mot de passe sur <strong>MedTimo</strong>.</p>"
                + "<p>Cliquez sur le bouton ci-dessous pour accéder au formulaire sécurisé :</p>"
                + "<p style='text-align: center;'>"
                + "<a href='" + resetLink + "' "
                + "style='display: inline-block; padding: 12px 24px; background-color: teal; color: white; "
                + "text-decoration: none; border-radius: 5px;'>"
                + "Réinitialiser mon mot de passe</a></p>"
                + "<p>Ce lien expirera dans 15 minutes.</p>"
                + "<p>Merci,<br>L’équipe MedTimo</p>"
                + "</div>";


        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(to);
            helper.setFrom(new InternetAddress("tonemail@gmail.com", "MedTimo")); // 🔁 remplace ici par ton adresse expéditrice
            helper.setSubject(subject);
            helper.setText(content, true); // true pour activer HTML

            mailSender.send(message);
        } catch (Exception e) {
            throw new RuntimeException("Erreur lors de l'envoi de l'e-mail : " + e.getMessage());
        }
    }
}
